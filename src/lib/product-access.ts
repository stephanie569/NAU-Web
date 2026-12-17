/** Shared-password gate for /product. Cookie is signed; never store the raw password. */

export const PRODUCT_ACCESS_COOKIE = "nau_product_access";

/** 30 days */
export const PRODUCT_ACCESS_MAX_AGE_SEC = 60 * 60 * 24 * 30;

const TOKEN_PREFIX = "v1";

function encoder() {
  return new TextEncoder();
}

function toHex(buffer: ArrayBuffer): string {
  return [...new Uint8Array(buffer)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqualString(a: string, b: string): boolean {
  const enc = encoder();
  const bufA = enc.encode(a);
  const bufB = enc.encode(b);
  if (bufA.length !== bufB.length) return false;
  let out = 0;
  for (let i = 0; i < bufA.length; i++) out |= bufA[i] ^ bufB[i];
  return out === 0;
}

async function hmacHex(secret: string, message: string): Promise<string> {
  const enc = encoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return toHex(signature);
}

export function getProductAccessPassword(): string | null {
  const value = process.env.PRODUCT_ACCESS_PASSWORD?.trim();
  return value ? value : null;
}

export function getProductAccessSigningSecret(): string | null {
  const explicit = process.env.PRODUCT_ACCESS_SECRET?.trim();
  if (explicit) return explicit;
  return getProductAccessPassword();
}

export async function passwordsMatch(submitted: string, expected: string): Promise<boolean> {
  const enc = encoder();
  const [left, right] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(submitted)),
    crypto.subtle.digest("SHA-256", enc.encode(expected)),
  ]);
  return timingSafeEqualString(toHex(left), toHex(right));
}

export async function createAccessToken(
  secret: string,
  maxAgeSec = PRODUCT_ACCESS_MAX_AGE_SEC,
): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + maxAgeSec;
  const payload = `${TOKEN_PREFIX}.${exp}`;
  const signature = await hmacHex(secret, payload);
  return `${payload}.${signature}`;
}

export async function verifyAccessToken(
  token: string | undefined,
  secret: string | null,
): Promise<boolean> {
  if (!token || !secret) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [prefix, expRaw, signature] = parts;
  if (prefix !== TOKEN_PREFIX || !expRaw || !signature) return false;
  const exp = Number(expRaw);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;
  const payload = `${prefix}.${expRaw}`;
  const expected = await hmacHex(secret, payload);
  return timingSafeEqualString(signature, expected);
}

/** Only allow same-origin relative paths under /product (not unlock). */
export function safeProductNextPath(raw: string | null | undefined): string {
  if (!raw || typeof raw !== "string") return "/product";
  const path = raw.trim();
  if (!path.startsWith("/") || path.startsWith("//")) return "/product";
  if (path.includes("://") || path.includes("\\")) return "/product";
  if (!path.startsWith("/product")) return "/product";
  if (path === "/product/unlock" || path.startsWith("/product/unlock?")) {
    return "/product";
  }
  return path;
}

/**
 * Browser-safe origin for redirects. Next may bind to 0.0.0.0, which
 * browsers refuse — prefer the public Host / forwarded headers instead.
 */
export function requestOrigin(request: Request): string {
  const url = new URL(request.url);
  const forwardedHost = request.headers.get("x-forwarded-host");
  const hostHeader = request.headers.get("host");
  const rawHost = (forwardedHost ?? hostHeader ?? url.host).split(",")[0].trim();
  const protoHeader = request.headers.get("x-forwarded-proto");
  const proto = (protoHeader?.split(",")[0].trim() || url.protocol.replace(":", "") || "http").replace(
    /:$/,
    "",
  );

  let host = rawHost || url.host;
  if (host.startsWith("0.0.0.0")) {
    host = host.replace(/^0\.0\.0\.0/, "127.0.0.1");
  }

  return `${proto}://${host}`;
}

export function absoluteProductUrl(request: Request, path: string): URL {
  return new URL(path, `${requestOrigin(request)}/`);
}
