import { execFile, spawn, type ChildProcess } from "child_process";
import { mkdtemp, rm } from "fs/promises";
import net from "net";
import { tmpdir } from "os";
import { join } from "path";
import { audiencesForProduct } from "@/lib/audience-market";
import type { SheetPersona } from "@/lib/moodboard-store";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

export type ExtractedProduct = {
  url: string;
  name: string;
  brand: string;
  model: string;
  year: string;
  price: string;
  description: string;
  image: string;
  personas: SheetPersona[];
};

type RawProduct = {
  name: string;
  brand: string;
  model: string;
  year: string;
  price: string;
  description: string;
  image: string;
};

type Browser = {
  port: number;
  socket: string;
  proc: ChildProcess;
  dir: string;
};

let browserTask: Promise<Browser> | null = null;

export async function extractProduct(pageUrl: string): Promise<ExtractedProduct> {
  const url = publicUrl(pageUrl);
  let raw = await readDirect(url);
  if (!raw.name) raw = await readWithChrome(url);
  if (!raw.name) {
    throw new Error("Couldn’t find a product on that page.");
  }
  const image = await imageDataUrl(raw.image);
  return {
    url: url.toString(),
    name: raw.name,
    brand: raw.brand,
    model: raw.model,
    year: raw.year,
    price: raw.price,
    description: raw.description,
    image,
    personas: audiencesForProduct({ ...raw, url: url.toString() }),
  };
}

function publicUrl(value: string) {
  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    throw new Error("Paste a full product link.");
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("Paste a full product link.");
  }
  const host = url.hostname.toLowerCase();
  if (
    host === "localhost" ||
    host.endsWith(".local") ||
    host === "0.0.0.0" ||
    /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[0-1])\.)/.test(host)
  ) {
    throw new Error("Paste a public product link.");
  }
  return url;
}

async function readDirect(url: URL): Promise<RawProduct> {
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) return emptyRaw();
    const html = await response.text();
    if (isBlocked(html)) return emptyRaw();
    return parseHtml(html, url);
  } catch {
    return emptyRaw();
  }
}

function isBlocked(html: string) {
  return /Hang Tight|botfailover|We’re working on it|We're working on it|System maintenance is in progress/i.test(
    html,
  );
}

function emptyRaw(): RawProduct {
  return { name: "", brand: "", model: "", year: "", price: "", description: "", image: "" };
}

function parseHtml(html: string, url: URL): RawProduct {
  const blocks = jsonLd(html);
  const product = blocks.find((block) => {
    const type = block["@type"];
    const types = Array.isArray(type) ? type : [type];
    return types.some((entry) => entry === "Product" || entry === "ProductGroup");
  });
  const name = clean(textOf(product?.name) || meta(html, "og:title") || tag(html, "title"));
  const description = clean(
    textOf(product?.description) || meta(html, "og:description") || meta(html, "description"),
  );
  const brand = clean(
    typeof product?.brand === "object" && product.brand
      ? textOf((product.brand as { name?: unknown }).name)
      : textOf(product?.brand),
  );
  const model = clean(
    textOf(product?.sku) || textOf(product?.mpn) || modelFromUrl(url) || modelFromText(html),
  );
  const year = yearFrom(`${description} ${html.slice(0, 200000)}`);
  const price = priceFrom(product, html);
  const image = imageFrom(product) || meta(html, "og:image");
  return { name: stripBrand(name, brand), brand, model, year, price, description, image };
}

function jsonLd(html: string) {
  const blocks: Array<Record<string, unknown>> = [];
  const pattern = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  for (const match of html.matchAll(pattern)) {
    try {
      const data = JSON.parse(decode(match[1])) as unknown;
      const list = Array.isArray(data) ? data : [data];
      for (const item of list) {
        if (!item || typeof item !== "object") continue;
        const record = item as Record<string, unknown>;
        if (Array.isArray(record["@graph"])) {
          for (const node of record["@graph"]) {
            if (node && typeof node === "object") blocks.push(node as Record<string, unknown>);
          }
        } else {
          blocks.push(record);
        }
      }
    } catch {
      continue;
    }
  }
  return blocks;
}

function textOf(value: unknown) {
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  return "";
}

function meta(html: string, property: string) {
  const pattern = new RegExp(
    `<meta[^>]+(?:property|name)=["']${property}["'][^>]+content=["']([^"']+)["']|<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${property}["']`,
    "i",
  );
  const match = html.match(pattern);
  return decode(match?.[1] || match?.[2] || "");
}

function tag(html: string, name: string) {
  const match = html.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"));
  return decode((match?.[1] || "").replace(/<[^>]+>/g, " "));
}

function imageFrom(product?: Record<string, unknown>) {
  const image = product?.image;
  if (typeof image === "string") return image;
  if (Array.isArray(image)) {
    const first = image.find((entry) => typeof entry === "string");
    if (typeof first === "string") return first;
    const object = image.find((entry) => entry && typeof entry === "object") as
      | { url?: string }
      | undefined;
    return object?.url || "";
  }
  if (image && typeof image === "object" && "url" in image) {
    return textOf((image as { url?: unknown }).url);
  }
  return "";
}

function priceFrom(product: Record<string, unknown> | undefined, html: string) {
  const offers = product?.offers;
  const offer = Array.isArray(offers) ? offers[0] : offers;
  if (offer && typeof offer === "object") {
    const record = offer as { price?: unknown; lowPrice?: unknown; priceCurrency?: unknown };
    const amount = textOf(record.price || record.lowPrice);
    const currency = textOf(record.priceCurrency);
    if (amount) return formatMoney(amount, currency);
  }
  const visible = html.match(/€\s?\d[\d\s.,]{0,8}|\$\s?\d[\d\s.,]{0,8}|£\s?\d[\d\s.,]{0,8}/);
  return visible ? formatMoney(visible[0], "") : "";
}

function formatMoney(amount: string, currency: string) {
  const number = amount.replace(/[^\d.,]/g, "").replace(/[.,]00$/, "");
  if (!number) return amount.trim();
  if (currency === "EUR" || amount.includes("€")) return `€${number}`;
  if (currency === "USD" || amount.includes("$")) return `$${number}`;
  if (currency === "GBP" || amount.includes("£")) return `£${number}`;
  return `${currency} ${number}`.trim();
}

function modelFromUrl(url: URL) {
  const match = url.pathname.match(/(\d{4,8})(?:\.html)?\/?$/);
  return match?.[1] || "";
}

function modelFromText(html: string) {
  const match = html.match(/Style\s*(?:No\.?|Number)?\s*[:#]?\s*([A-Z0-9-]{4,})/i);
  return match?.[1] || "";
}

function yearFrom(text: string) {
  const season = text.match(/\b(Spring|Summer|Fall|Autumn|Winter)\s+(20\d{2})\b/i);
  if (season) return `${season[1][0].toUpperCase()}${season[1].slice(1).toLowerCase()} ${season[2]}`;
  return "";
}

function stripBrand(name: string, brand: string) {
  if (!brand) return name;
  return name.replace(new RegExp(`\\s*[|–-]\\s*${brand}\\s*$`, "i"), "").trim() || name;
}

function clean(value: string) {
  return decode(value).replace(/\s+/g, " ").trim();
}

function decode(value: string) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
}

const PAGE_READER = `(() => {
  function blocks() {
    const found = [];
    for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
      try {
        const data = JSON.parse(script.textContent || "");
        const list = Array.isArray(data) ? data : [data];
        for (const item of list) {
          if (item && item["@graph"]) found.push(...item["@graph"]);
          else if (item) found.push(item);
        }
      } catch {}
    }
    return found;
  }
  const product = blocks().find((item) => {
    const type = item && item["@type"];
    const types = Array.isArray(type) ? type : [type];
    return types && types.some((entry) => entry === "Product" || entry === "ProductGroup");
  });
  const text = document.body ? document.body.innerText : "";
  const price = (text.match(/€\\s?\\d[\\d\\s.,]{0,8}|\\$\\s?\\d[\\d\\s.,]{0,8}|£\\s?\\d[\\d\\s.,]{0,8}/) || [])[0] || "";
  const season = (text.match(/\\b(Spring|Summer|Fall|Autumn|Winter)\\s+20\\d{2}\\b/i) || [])[0] || "";
  const heading = document.querySelector("h1");
  return JSON.stringify({
    name: (product && product.name) || (heading && heading.textContent) || document.title || "",
    description: (product && product.description) || "",
    brand: (product && product.brand && (product.brand.name || product.brand)) || "",
    sku: (product && (product.sku || product.mpn)) || "",
    image: (product && (Array.isArray(product.image) ? product.image[0] : product.image)) || "",
    price,
    season,
  });
})()`;

async function readWithChrome(url: URL): Promise<RawProduct> {
  const browser = await getBrowser();
  hideBrowser(browser.proc.pid);
  const ws = new WebSocket(browser.socket);
  await onceOpen(ws);
  const send = cdp(ws);
  try {
    const created = await send<{ targetId: string }>("Target.createTarget", { url: url.toString() });
    hideBrowser(browser.proc.pid);
    await parkWindow(send, created.targetId);
    const attached = await send<{ sessionId: string }>("Target.attachToTarget", {
      targetId: created.targetId,
      flatten: true,
    });
    const sessionId = attached.sessionId;
    let payload = "";
    for (let attempt = 0; attempt < 16; attempt += 1) {
      hideBrowser(browser.proc.pid);
      await wait(700);
      const result = await send<{ result?: { value?: string } }>(
        "Runtime.evaluate",
        { expression: PAGE_READER, returnByValue: true },
        sessionId,
      );
      payload = result.result?.value || "";
      if (payload.startsWith("{")) {
        const parsed = JSON.parse(payload) as { name?: string; description?: string };
        const ready = parsed.name && !/Hang Tight|working on it/i.test(parsed.name);
        if (ready && ((parsed.description && parsed.description.length > 40) || attempt >= 10)) break;
      }
    }
    await send("Target.closeTarget", { targetId: created.targetId });
    const data = payload ? (JSON.parse(payload) as Record<string, unknown>) : {};
    const name = clean(textOf(data.name));
    if (!name || /Hang Tight|working on it/i.test(name)) return emptyRaw();
    const imageValue = data.image;
    const image =
      typeof imageValue === "string"
        ? imageValue
        : imageValue && typeof imageValue === "object"
          ? textOf((imageValue as { url?: unknown }).url)
          : "";
    return {
      name: stripBrand(name, clean(textOf(data.brand))),
      brand: clean(textOf(data.brand)),
      model: clean(textOf(data.sku) || modelFromUrl(url)),
      year: yearFrom(textOf(data.season)),
      price: formatMoney(textOf(data.price), ""),
      description: clean(textOf(data.description)),
      image,
    };
  } finally {
    ws.close();
  }
}

async function imageDataUrl(imageUrl: string) {
  if (!imageUrl) return "";
  const sized = studioImage(imageUrl);
  const response = await fetch(sized, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
      Accept: "image/avif,image/webp,image/png,image/jpeg,*/*",
    },
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) return "";
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length > 8_000_000) return "";
  const type = response.headers.get("content-type") || "image/jpeg";
  return `data:${type.split(";")[0]};base64,${bytes.toString("base64")}`;
}

function studioImage(imageUrl: string) {
  try {
    const url = new URL(imageUrl);
    if (url.hostname.includes("patagonia.com") && url.pathname.includes("/images/hi-res/")) {
      url.searchParams.set("sw", "1200");
      url.searchParams.set("sh", "1200");
      url.searchParams.set("sfrm", "png");
      url.searchParams.set("q", "90");
      url.searchParams.delete("bgcolor");
    }
    return url.toString();
  } catch {
    return imageUrl;
  }
}

async function getBrowser() {
  if (!browserTask) {
    browserTask = launchBrowser().catch((error) => {
      browserTask = null;
      throw error;
    });
  }
  return browserTask;
}

async function launchBrowser(): Promise<Browser> {
  const port = await freePort();
  const dir = await mkdtemp(join(tmpdir(), "nau-product-"));
  const proc = spawn(
    CHROME,
    [
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${dir}`,
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-blink-features=AutomationControlled",
      "--disable-extensions",
      "--window-position=-32000,-32000",
      "--window-size=900,700",
      "about:blank",
    ],
    { stdio: "ignore" },
  );
  hideBrowser(proc.pid);
  const keepHidden = setInterval(() => hideBrowser(proc.pid), 200);
  proc.once("exit", () => {
    clearInterval(keepHidden);
    browserTask = null;
    void rm(dir, { recursive: true, force: true });
  });
  const version = await waitForJson(port);
  return { port, socket: version.webSocketDebuggerUrl, proc, dir };
}

async function waitForJson(port: number) {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (response.ok) return (await response.json()) as { webSocketDebuggerUrl: string };
    } catch {
      await wait(150);
    }
  }
  throw new Error("Couldn’t open a browser to read that page.");
}

function hideBrowser(pid: number | undefined) {
  if (!pid) return;
  execFile(
    "osascript",
    [
      "-e",
      `tell application "System Events" to set visible of (first process whose unix id is ${pid}) to false`,
    ],
    () => {},
  );
}

async function parkWindow(
  send: <T>(method: string, params?: object, sessionId?: string) => Promise<T>,
  targetId: string,
) {
  try {
    const { windowId } = await send<{ windowId: number }>("Browser.getWindowForTarget", { targetId });
    await send("Browser.setWindowBounds", {
      windowId,
      bounds: { left: -32000, top: -32000, width: 900, height: 700, windowState: "minimized" },
    });
  } catch {
    // The process stays hidden even if the window bounds cannot be changed.
  }
}

function freePort() {
  return new Promise<number>((resolve, reject) => {
    const server = net.createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      const port = typeof address === "object" && address ? address.port : 0;
      server.close(() => resolve(port));
    });
  });
}

function onceOpen(ws: WebSocket) {
  return new Promise<void>((resolve, reject) => {
    ws.addEventListener("open", () => resolve(), { once: true });
    ws.addEventListener("error", () => reject(new Error("Couldn’t open a browser to read that page.")), {
      once: true,
    });
  });
}

function cdp(ws: WebSocket) {
  let id = 0;
  const pending = new Map<number, { resolve: (value: unknown) => void; reject: (error: Error) => void }>();
  ws.addEventListener("message", (event) => {
    const data = JSON.parse(String(event.data)) as {
      id?: number;
      result?: unknown;
      error?: { message?: string };
    };
    if (!data.id || !pending.has(data.id)) return;
    const waiter = pending.get(data.id)!;
    pending.delete(data.id);
    if (data.error) waiter.reject(new Error(data.error.message || "Browser read failed."));
    else waiter.resolve(data.result);
  });
  return function send<T>(method: string, params?: object, sessionId?: string) {
    const msgId = ++id;
    return new Promise<T>((resolve, reject) => {
      const timer = setTimeout(() => {
        pending.delete(msgId);
        reject(new Error("The product page took too long."));
      }, 20000);
      pending.set(msgId, {
        resolve: (value) => {
          clearTimeout(timer);
          resolve(value as T);
        },
        reject: (error) => {
          clearTimeout(timer);
          reject(error);
        },
      });
      ws.send(JSON.stringify({ id: msgId, method, params, sessionId }));
    });
  };
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
