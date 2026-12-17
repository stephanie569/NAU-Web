import { isBaseId } from "@/lib/moodboard-elements";

export type NoteColor = string;

export type BoardTheme = {
  paper: string;
  accent: string;
  bar: string;
  ink: string;
};

export const DEFAULT_THEME: BoardTheme = {
  paper: "#f7f4ee",
  accent: "#3f6fd6",
  bar: "#6d92e4",
  ink: "#1a1a1a",
};

export type NoteItem = {
  id: string;
  kind: "note";
  zone: string;
  text: string;
  color: NoteColor;
  x: number;
  y: number;
};

export type ImageItem = {
  id: string;
  kind: "image";
  zone: string;
  imageId: string;
  x: number;
  y: number;
  w: number;
};

export type SwatchItem = {
  id: string;
  kind: "swatch";
  zone: string;
  color: string;
  x: number;
  y: number;
};

export const TEXT_FONTS = [
  "inter",
  "playfair",
  "grotesk",
  "bebas",
  "mono",
  "caveat",
  "bagel",
  "display",
  "gochi",
  "courier",
] as const;

export type TextFont = (typeof TEXT_FONTS)[number];

export type TextItem = {
  id: string;
  kind: "text";
  zone: string;
  text: string;
  font: TextFont;
  x: number;
  y: number;
};

export type StickerItem = {
  id: string;
  kind: "sticker";
  zone: string;
  asset: string;
  x: number;
  y: number;
  w: number;
};

export type EpisodeBrief = {
  zone: string;
  script: string;
  shotlist: string;
  imageIds: string[];
  idea?: string;
  reelId?: string;
  reelName?: string;
};

export type BoardItem = NoteItem | ImageItem | SwatchItem | TextItem | StickerItem;

export type Camera = {
  x: number;
  y: number;
  zoom: number;
};

export type PersonaReference = {
  title: string;
  place: string;
  kind: string;
  url: string;
  image: string;
};

export type SheetPersona = {
  id: string;
  name: string;
  age: number;
  city: string;
  role: string;
  line: string;
  reasons: string[];
  tags: string[];
  pain?: string;
  solves?: string;
  habits?: string[];
  traits?: string[];
  neglected?: boolean;
  watches?: string;
  portrait?: string;
  geography?: string;
  references?: PersonaReference[];
};

export type SheetProduct = {
  url: string;
  name: string;
  brand: string;
  model: string;
  year: string;
  price: string;
  imageId: string;
  personas: SheetPersona[];
};

export type BoardSheet = {
  id: string;
  x: number;
  y: number;
  product: SheetProduct | null;
};

export type BoardState = {
  product: string;
  price: string;
  items: BoardItem[];
  sheets: BoardSheet[];
  camera: Camera;
  theme: BoardTheme;
  episodes: EpisodeBrief[];
};

export const emptyBoard = (): BoardState => ({
  product: "",
  price: "",
  items: [],
  sheets: [{ id: "primary", x: 72, y: 168, product: null }],
  camera: { x: 28, y: 20, zoom: 0.78 },
  theme: DEFAULT_THEME,
  episodes: [],
});

function layoutKey(slug: string) {
  return `nau-moodboard-v2:${slug}`;
}

function isItem(value: unknown): value is BoardItem {
  if (!value || typeof value !== "object") return false;
  const item = value as BoardItem;
  if (typeof item.id !== "string" || typeof item.zone !== "string") return false;
  if (item.kind === "note") return typeof item.text === "string";
  if (item.kind === "image") return typeof item.imageId === "string";
  if (item.kind === "swatch") return typeof item.color === "string";
  if (item.kind === "text") {
    return typeof item.text === "string" && (TEXT_FONTS as readonly string[]).includes(item.font);
  }
  if (item.kind === "sticker") return isBaseId(item.asset) && Number.isFinite(item.w);
  return false;
}

export function loadLayout(slug: string): BoardState {
  try {
    const saved = localStorage.getItem(layoutKey(slug));
    if (saved) return normalize(JSON.parse(saved));

    const previous = localStorage.getItem(`nau-moodboard-v1:${slug}`);
    if (!previous) return emptyBoard();
    const old = JSON.parse(previous) as {
      product?: string;
      price?: string;
      notes?: Array<Omit<NoteItem, "kind">>;
    };
    return normalize({
      product: old.product,
      price: old.price,
      items: (old.notes ?? []).map((note) => ({ ...note, kind: "note" })),
    });
  } catch {
    return emptyBoard();
  }
}

function isPersona(value: unknown): value is SheetPersona {
  if (!value || typeof value !== "object") return false;
  const persona = value as SheetPersona;
  return (
    typeof persona.id === "string" &&
    typeof persona.name === "string" &&
    typeof persona.age === "number" &&
    typeof persona.city === "string" &&
    typeof persona.role === "string" &&
    typeof persona.line === "string" &&
    Array.isArray(persona.reasons) &&
    Array.isArray(persona.tags)
  );
}

function isSheet(value: unknown): value is BoardSheet {
  if (!value || typeof value !== "object") return false;
  const sheet = value as BoardSheet;
  if (typeof sheet.id !== "string" || !Number.isFinite(sheet.x) || !Number.isFinite(sheet.y)) {
    return false;
  }
  if (sheet.product === null) return true;
  const product = sheet.product;
  if (!product || typeof product !== "object") return false;
  return (
    typeof product.url === "string" &&
    typeof product.name === "string" &&
    typeof product.brand === "string" &&
    typeof product.model === "string" &&
    typeof product.year === "string" &&
    typeof product.price === "string" &&
    typeof product.imageId === "string" &&
    Array.isArray(product.personas) &&
    product.personas.every(isPersona)
  );
}

function normalize(value: unknown): BoardState {
  const record = (value ?? {}) as Partial<BoardState> & {
    template?: { x?: number; y?: number };
  };
  const fallback = emptyBoard();
  const camera = record.camera;
  const sheets = Array.isArray(record.sheets) ? record.sheets.filter(isSheet) : [];
  const legacy = record.template;
  return {
    product: typeof record.product === "string" ? record.product : "",
    price: typeof record.price === "string" ? record.price : "",
    items: Array.isArray(record.items)
      ? record.items.filter(isItem).map((item) => ({ ...item, zone: remapZone(item.zone) }))
      : [],
    sheets: sheets.length
      ? sheets
      : [
          {
            id: "primary",
            x: legacy && Number.isFinite(legacy.x) ? legacy.x! : fallback.sheets[0].x,
            y: legacy && Number.isFinite(legacy.y) ? legacy.y! : fallback.sheets[0].y,
            product: null,
          },
        ],
    camera:
      camera &&
      Number.isFinite(camera.x) &&
      Number.isFinite(camera.y) &&
      Number.isFinite(camera.zoom)
        ? camera
        : fallback.camera,
    theme: themeOf(record.theme),
    episodes: Array.isArray(record.episodes)
      ? record.episodes.filter(isEpisode).map((episode) => ({
          ...episode,
          idea: typeof episode.idea === "string" ? episode.idea : "",
          reelId: typeof episode.reelId === "string" ? episode.reelId : "",
          reelName: typeof episode.reelName === "string" ? episode.reelName : "",
          zone: remapZone(episode.zone),
        }))
      : [],
  };
}

function isEpisode(value: unknown): value is EpisodeBrief {
  if (!value || typeof value !== "object") return false;
  const episode = value as EpisodeBrief;
  return (
    typeof episode.zone === "string" &&
    typeof episode.script === "string" &&
    typeof episode.shotlist === "string" &&
    Array.isArray(episode.imageIds) &&
    episode.imageIds.every((id) => typeof id === "string")
  );
}

function remapZone(zone: string) {
  const split = zone.indexOf(":");
  const prefix = split === -1 ? "" : zone.slice(0, split + 1);
  const bare = split === -1 ? zone : zone.slice(split + 1);
  if (!bare.startsWith("series-")) return zone;
  const next = bare === "series-6b" ? "episode-9" : bare.replace(/^series-/, "episode-");
  return prefix + next;
}

function isHex(value: unknown): value is string {
  return typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value);
}

function themeOf(value: unknown): BoardTheme {
  if (!value || typeof value !== "object") return DEFAULT_THEME;
  const theme = value as Partial<BoardTheme>;
  return {
    paper: isHex(theme.paper) ? theme.paper : DEFAULT_THEME.paper,
    accent: isHex(theme.accent) ? theme.accent : DEFAULT_THEME.accent,
    bar: isHex(theme.bar) ? theme.bar : DEFAULT_THEME.bar,
    ink: isHex(theme.ink) ? theme.ink : DEFAULT_THEME.ink,
  };
}

export function saveLayout(slug: string, board: BoardState) {
  localStorage.setItem(layoutKey(slug), JSON.stringify(board));
}

export type MediaKind = "brand" | "photo";

export type MediaAsset = {
  id: string;
  name: string;
  kind: MediaKind;
};

function mediaKey(slug: string) {
  return `nau-moodboard-media:${slug}`;
}

function isMedia(value: unknown): value is MediaAsset {
  if (!value || typeof value !== "object") return false;
  const asset = value as MediaAsset;
  return (
    typeof asset.id === "string" &&
    typeof asset.name === "string" &&
    (asset.kind === "brand" || asset.kind === "photo")
  );
}

export function loadMedia(slug: string): MediaAsset[] {
  try {
    const saved = localStorage.getItem(mediaKey(slug));
    if (!saved) return [];
    const parsed = JSON.parse(saved) as unknown;
    return Array.isArray(parsed) ? parsed.filter(isMedia) : [];
  } catch {
    return [];
  }
}

export function saveMedia(slug: string, assets: MediaAsset[]) {
  localStorage.setItem(mediaKey(slug), JSON.stringify(assets));
}

const DB_NAME = "nau-moodboard";
const STORE = "images";

function openDb() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function putImage(id: string, blob: Blob) {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(blob, id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

export async function getImage(id: string) {
  const db = await openDb();
  const blob = await new Promise<Blob | undefined>((resolve, reject) => {
    const tx = db.transaction(STORE, "readonly");
    const request = tx.objectStore(STORE).get(id);
    request.onsuccess = () => resolve(request.result as Blob | undefined);
    request.onerror = () => reject(request.error);
  });
  db.close();
  return blob;
}

export async function deleteImage(id: string) {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

export async function compressImage(file: File) {
  try {
    const bitmap = await createImageBitmap(file);
    const max = 1600;
    const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");
    if (!context) return file;
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.84),
    );
    return blob ?? file;
  } catch {
    return file;
  }
}
