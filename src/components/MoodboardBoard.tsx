"use client";

import "@fontsource/bebas-neue/latin-400.css";
import "@fontsource/caveat/latin-500.css";
import "@fontsource/courier-prime/latin-400.css";
import "@fontsource/dm-serif-display/latin-400.css";
import "@fontsource/gochi-hand/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/playfair-display/latin-500.css";
import "@fontsource/space-grotesk/latin-500.css";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { portraitFor } from "@/components/NanoPuffAudience";
import { MoodboardBack } from "@/components/MoodboardBack";
import { MinimiseIcon, ParkedTabs, useParkedTab } from "@/components/ParkedTabs";
import { SeriesGuides } from "@/components/SeriesGuides";
import { MoodboardNav } from "@/components/MoodboardNav";
import { cutoutProduct } from "@/lib/cutout-product";
import { nauMark } from "@/lib/fonts";
import {
  BASE_GROUPS,
  BASE_LIBRARY,
  baseAsset,
  type BaseGroup,
} from "@/lib/moodboard-elements";
import { explorersSeries, nanoSeries, type MoodboardProject } from "@/lib/moodboard-projects";
import { audienceWeek, audiencesForSlug, seriesBriefFor } from "@/lib/audience-market";
import { averageQuote, money, seriesItems } from "@/lib/series-prices";
import {
  compressImage,
  deleteImage,
  getImage,
  DEFAULT_THEME,
  emptyBoard,
  loadLayout,
  loadMedia,
  putImage,
  saveLayout,
  saveMedia,
  type BoardItem,
  type BoardSheet,
  type BoardState,
  type BoardTheme,
  type EpisodeBrief,
  type SheetPersona,
  type ImageItem,
  type MediaAsset,
  type MediaKind,
  type NoteColor,
  type NoteItem,
  type StickerItem,
  type TextFont,
  type TextItem,
} from "@/lib/moodboard-store";

const SHEET_STEP = 1184;

const EPISODES = Array.from({ length: 10 }, (_, index) => ({
  id: `episode-${index + 1}`,
  label: `Episode ${index + 1}`,
}));

const NANO_SERIES = nanoSeries;
const EXPLORERS_SERIES = explorersSeries;

const EMPTY: BoardState = emptyBoard();

const SWATCHES = [
  "#eeede9",
  "#382c24",
  "#3666cc",
  "#4476b5",
  "#c8d0d8",
  "#d8ae6c",
  "#c0c090",
  "#903630",
];

const NOTE_COLORS = [
  { name: "Yellow", color: "#f6e27a" },
  { name: "Cream", color: "#eeede9" },
  { name: "Mustard", color: "#d8ae6c" },
  { name: "Orange", color: "#f0b27a" },
  { name: "Pink", color: "#f3b6c8" },
  { name: "Sage", color: "#c0c090" },
  { name: "Green", color: "#9dcb8c" },
  { name: "Pale", color: "#c8d0d8" },
  { name: "Sky", color: "#9ec4e8" },
  { name: "Cobalt", color: "#3666cc" },
  { name: "Lilac", color: "#cbb6e0" },
  { name: "Terra", color: "#903630" },
  { name: "Ink", color: "#382c24" },
];

type PaintRole = "paper" | "accent" | "ink";

type ToolPanel = "notes" | "colors" | "fonts" | "media" | "base";

function readableOn(hex: string) {
  const raw = hex.replace("#", "");
  if (raw.length !== 6) return "#1a1a1a";
  const red = Number.parseInt(raw.slice(0, 2), 16);
  const green = Number.parseInt(raw.slice(2, 4), 16);
  const blue = Number.parseInt(raw.slice(4, 6), 16);
  return (0.299 * red + 0.587 * green + 0.114 * blue) / 255 > 0.64 ? "#382c24" : "#f7f4ee";
}

function noteFill(color: string) {
  if (color === "yellow") return "#f6e27a";
  if (color === "blue") return "#c8d0d8";
  return color;
}

const FAMILIES: Record<TextFont, string> = {
  inter: "var(--font-inter), Inter, sans-serif",
  playfair: "'Playfair Display', Georgia, serif",
  grotesk: "'Space Grotesk', sans-serif",
  bebas: "'Bebas Neue', Impact, sans-serif",
  mono: "'IBM Plex Mono', ui-monospace, monospace",
  caveat: "Caveat, cursive",
  bagel: `${nauMark.style.fontFamily}, sans-serif`,
  display: "'DM Serif Display', Georgia, serif",
  gochi: "'Gochi Hand', cursive",
  courier: "'Courier Prime', 'Courier New', monospace",
};

const FONTS: { id: TextFont; name: string; family: string }[] = [
  { id: "display", name: "DM Serif Display", family: FAMILIES.display },
  { id: "gochi", name: "Gochi Hand", family: FAMILIES.gochi },
  { id: "bebas", name: "Bebas Neue", family: FAMILIES.bebas },
  { id: "courier", name: "Courier Prime", family: FAMILIES.courier },
  { id: "inter", name: "Inter", family: FAMILIES.inter },
];

function fontFamily(id: TextFont) {
  return FAMILIES[id] ?? FAMILIES.inter;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

type ItemPatch = {
  zone?: string;
  x?: number;
  y?: number;
  w?: number;
  text?: string;
  font?: TextFont;
};

function newId() {
  return crypto.randomUUID();
}

export function MoodboardBoard({ project }: { project: MoodboardProject }) {
  const [board, setBoard] = useState<BoardState>(EMPTY);
  const [ready, setReady] = useState(false);
  const [urls, setUrls] = useState<Record<string, string>>({});
  const [noteColor, setNoteColor] = useState<NoteColor>("#f6e27a");
  const [activeZone, setActiveZone] = useState("canvas");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [media, setMedia] = useState<MediaAsset[]>([]);
  const [productLink, setProductLink] = useState("");
  const [focusedSheetId, setFocusedSheetId] = useState<string | null>(null);
  const [extracting, setExtracting] = useState(false);
  const [episodeZone, setEpisodeZone] = useState<string | null>(null);
  const [episodeMinimized, setEpisodeMinimized] = useState(false);
  const [extractNote, setExtractNote] = useState("");
  const mediaRef = useRef<HTMLInputElement>(null);
  const mediaKindRef = useRef<MediaKind>("brand");
  const slugRef = useRef(project.slug);
  if (slugRef.current !== project.slug) {
    slugRef.current = project.slug;
    setReady(false);
    setMedia([]);
  }
  const viewportRef = useRef<HTMLElement>(null);
  const templateDrag = useRef<{
    sheetId: string;
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);
  const panDrag = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    const created: string[] = [];

    async function restore() {
      const layout = loadLayout(project.slug);
      const library = loadMedia(project.slug);
      if (cancelled) return;
      setBoard(layout);
      setMedia(library);
      const ids = new Set<string>();
      for (const item of layout.items) {
        if (item.kind === "image") ids.add(item.imageId);
      }
      for (const sheet of layout.sheets) {
        if (sheet.product?.imageId) ids.add(sheet.product.imageId);
      }
      for (const asset of library) ids.add(asset.id);
      for (const episode of layout.episodes) {
        for (const imageId of episode.imageIds) ids.add(imageId);
        if (episode.reelId) ids.add(episode.reelId);
      }
      const next: Record<string, string> = {};
      for (const imageId of ids) {
        const blob = await getImage(imageId);
        if (!blob || cancelled) continue;
        const url = URL.createObjectURL(blob);
        created.push(url);
        next[imageId] = url;
      }
      if (!cancelled) {
        setUrls(next);
        setReady(true);
      }
    }

    setReady(false);
    restore();

    return () => {
      cancelled = true;
      created.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [project.slug]);

  useEffect(() => {
    if (!ready) return;
    saveLayout(project.slug, board);
  }, [board, project.slug, ready]);

  useEffect(() => {
    if (!ready) return;
    saveMedia(project.slug, media);
  }, [media, project.slug, ready]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Backspace" && event.key !== "Delete") return;
      const tag = (event.target as HTMLElement).tagName;
      if (tag === "TEXTAREA" || tag === "INPUT") return;
      if (!selectedId) return;
      event.preventDefault();
      removeItem(selectedId);
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    function onPaste(event: ClipboardEvent) {
      const files = [...(event.clipboardData?.files ?? [])].filter((file) =>
        file.type.startsWith("image/"),
      );
      if (!files.length) return;
      event.preventDefault();
      void addImages(
        files,
        activeZone,
        activeZone === "canvas" ? viewCenter() : undefined,
      );
    }

    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  });

  function zoomBy(clientX: number, clientY: number, factor: number) {
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect) return;
    setBoard((current) => {
      const { x, y, zoom } = current.camera;
      const scale = clamp(zoom * factor, 0.15, 3);
      const mx = clientX - rect.left;
      const my = clientY - rect.top;
      const wx = (mx - x) / zoom;
      const wy = (my - y) / zoom;
      return {
        ...current,
        camera: { zoom: scale, x: mx - wx * scale, y: my - wy * scale },
      };
    });
  }

  function zoomTowardCenter(factor: number) {
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect) return;
    zoomBy(rect.left + rect.width / 2, rect.top + rect.height / 2, factor);
  }

  function focusSheet(sheet: BoardSheet) {
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect) return;
    setFocusedSheetId(sheet.id);
    setBoard((current) => {
      const width = 1120;
      const height = 900;
      const zoom = clamp(
        Math.min((rect.width - 96) / width, (rect.height - 96) / height),
        0.35,
        1,
      );
      return {
        ...current,
        camera: {
          zoom,
          x: (rect.width - width * zoom) / 2 - sheet.x * zoom,
          y: (rect.height - height * zoom) / 2 - (sheet.y - 72) * zoom,
        },
      };
    });
  }

  function worldPoint(clientX: number, clientY: number) {
    const rect = viewportRef.current?.getBoundingClientRect();
    const { x, y, zoom } = board.camera;
    if (!rect) return { x: 180, y: 140 };
    return {
      x: (clientX - rect.left - x) / zoom,
      y: (clientY - rect.top - y) / zoom,
    };
  }

  function viewCenter() {
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect) return { x: 180, y: 140 };
    return worldPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
  }

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  function updateItem(id: string, next: ItemPatch) {
    setBoard((current) => ({
      ...current,
      items: current.items.map((item) =>
        item.id === id ? ({ ...item, ...next } as BoardItem) : item,
      ),
    }));
  }

  function forgetImage(imageId: string) {
    void deleteImage(imageId);
    setUrls((current) => {
      const url = current[imageId];
      if (url) URL.revokeObjectURL(url);
      const next = { ...current };
      delete next[imageId];
      return next;
    });
  }

  function removeSheet(sheetId: string) {
    const sheet = board.sheets.find((entry) => entry.id === sheetId);
    if (!sheet) return;
    const remainingSheets = board.sheets.filter((entry) => entry.id !== sheetId);
    const remainingItems = board.items.filter((item) => !zoneBelongsToSheet(sheetId, item.zone));
    const stillUsed = new Set<string>();
    for (const item of remainingItems) {
      if (item.kind === "image") stillUsed.add(item.imageId);
    }
    for (const entry of remainingSheets) {
      if (entry.product?.imageId) stillUsed.add(entry.product.imageId);
    }
    for (const asset of media) stillUsed.add(asset.id);
    const dropped = new Set<string>();
    for (const item of board.items) {
      if (item.kind === "image" && zoneBelongsToSheet(sheetId, item.zone)) dropped.add(item.imageId);
    }
    if (sheet.product?.imageId) dropped.add(sheet.product.imageId);
    for (const episode of board.episodes ?? []) {
      if (zoneBelongsToSheet(sheetId, episode.zone)) {
        for (const imageId of episode.imageIds) dropped.add(imageId);
        if (episode.reelId) dropped.add(episode.reelId);
      } else {
        for (const imageId of episode.imageIds) stillUsed.add(imageId);
        if (episode.reelId) stillUsed.add(episode.reelId);
      }
    }
    for (const imageId of dropped) {
      if (!stillUsed.has(imageId)) forgetImage(imageId);
    }
    setSelectedId((current) => {
      const selected = board.items.find((item) => item.id === current);
      return selected && zoneBelongsToSheet(sheetId, selected.zone) ? null : current;
    });
    setActiveZone((current) => (zoneBelongsToSheet(sheetId, current) ? "canvas" : current));
    setEpisodeZone((current) => (current && zoneBelongsToSheet(sheetId, current) ? null : current));
    setBoard((current) => ({
      ...current,
      sheets: lineUpSheets(current.sheets.filter((entry) => entry.id !== sheetId)),
      items: current.items.filter((item) => !zoneBelongsToSheet(sheetId, item.zone)),
      episodes: (current.episodes ?? []).filter((episode) => !zoneBelongsToSheet(sheetId, episode.zone)),
    }));
  }

  function removeItem(id: string) {
    const item = board.items.find((entry) => entry.id === id);
    if (item?.kind === "image") {
      const imageId = item.imageId;
      const keptOnBoard = board.items.some(
        (entry) => entry.id !== id && entry.kind === "image" && entry.imageId === imageId,
      );
      const keptInFolder = media.some((asset) => asset.id === imageId);
      const keptOnSheet = board.sheets.some((sheet) => sheet.product?.imageId === imageId);
      const keptInEpisode = (board.episodes ?? []).some((episode) => episode.imageIds.includes(imageId));
      if (!keptOnBoard && !keptInFolder && !keptOnSheet && !keptInEpisode) forgetImage(imageId);
    }
    setSelectedId((current) => (current === id ? null : current));
    setBoard((current) => ({
      ...current,
      items: current.items.filter((entry) => entry.id !== id),
    }));
  }

  async function addMediaFiles(files: File[], kind: MediaKind) {
    const images = files.filter((file) => file.type.startsWith("image/"));
    if (!images.length) return;
    const made: MediaAsset[] = [];
    const nextUrls: Record<string, string> = {};
    for (const file of images) {
      const blob = kind === "photo" ? await compressImage(file) : file;
      const id = newId();
      await putImage(id, blob);
      nextUrls[id] = URL.createObjectURL(blob);
      const name = file.name.replace(/\.[^.]+$/, "") || "Untitled";
      made.push({ id, name, kind });
    }
    setUrls((current) => ({ ...current, ...nextUrls }));
    setMedia((current) => [...made, ...current]);
  }

  function paintBoard(role: PaintRole, color: string) {
    setBoard((current) => ({
      ...current,
      theme: {
        ...current.theme,
        paper: role === "paper" ? color : current.theme.paper,
        accent: role === "accent" ? color : current.theme.accent,
        bar: role === "accent" ? color : current.theme.bar,
        ink: role === "ink" ? color : current.theme.ink,
      },
    }));
  }

  function placeMedia(asset: MediaAsset) {
    const zone = activeZone;
    const count = board.items.filter((item) => item.zone === zone).length;
    const onCanvas = zone === "canvas";
    const image: ImageItem = {
      id: newId(),
      kind: "image",
      zone,
      imageId: asset.id,
      x: onCanvas ? 64 + (count % 4) * 28 : 4 + (count % 3) * 24,
      y: onCanvas ? 110 + (count % 4) * 24 : 10 + (count % 3) * 16,
      w: onCanvas ? 280 : 46,
    };
    setBoard((current) => ({ ...current, items: [...current.items, image] }));
    setSelectedId(image.id);
    setActiveZone(zone);
  }

  function placeBase(assetId: string) {
    const zone = activeZone;
    const count = board.items.filter((item) => item.zone === zone).length;
    const onCanvas = zone === "canvas";
    const sticker: StickerItem = {
      id: newId(),
      kind: "sticker",
      zone,
      asset: assetId,
      x: onCanvas ? 72 + (count % 4) * 24 : 8 + (count % 3) * 18,
      y: onCanvas ? 120 + (count % 4) * 24 : 16 + (count % 3) * 16,
      w: onCanvas ? 140 : 36,
    };
    setBoard((current) => ({ ...current, items: [...current.items, sticker] }));
    setSelectedId(sticker.id);
    setActiveZone(zone);
  }

  function removeMedia(id: string) {
    setMedia((current) => current.filter((asset) => asset.id !== id));
    setBoard((current) => ({
      ...current,
      items: current.items.filter((item) => !(item.kind === "image" && item.imageId === id)),
    }));
    setSelectedId((current) => {
      const selected = board.items.find((item) => item.id === current);
      if (selected?.kind === "image" && selected.imageId === id) return null;
      return current;
    });
    forgetImage(id);
  }

  function episodeBrief(zone: string): EpisodeBrief {
    const saved = (board.episodes ?? []).find((episode) => episode.zone === zone);
    const seed = episodeSeed(project.slug, zone);
    return {
      zone,
      script: saved?.script || seed?.script || "",
      shotlist: saved?.shotlist || "",
      imageIds: saved?.imageIds ?? [],
      idea: saved?.idea || seed?.idea || "",
      reelId: saved?.reelId || "",
      reelName: saved?.reelName || "",
    };
  }

  function writeEpisode(zone: string, patch: Partial<EpisodeBrief>) {
    setBoard((current) => {
      const episodes = current.episodes ?? [];
      const existing = episodes.find((episode) => episode.zone === zone);
      const seed = episodeSeed(project.slug, zone);
      const next = {
        zone,
        script: seed?.script || "",
        shotlist: "",
        imageIds: [] as string[],
        idea: seed?.idea || "",
        reelId: "",
        reelName: "",
        ...existing,
        ...patch,
      };
      const blank =
        next.script.trim() === "" &&
        next.shotlist.trim() === "" &&
        (next.idea ?? "").trim() === "" &&
        !next.reelId &&
        next.imageIds.length === 0;
      return {
        ...current,
        episodes: blank
          ? episodes.filter((episode) => episode.zone !== zone)
          : existing
            ? episodes.map((episode) => (episode.zone === zone ? next : episode))
            : [...episodes, next],
      };
    });
  }

  async function setEpisodeReel(zone: string, file: File) {
    if (!file.type.startsWith("video/")) return;
    const reelId = newId();
    await putImage(reelId, file);
    const previous = episodeBrief(zone).reelId;
    setUrls((current) => ({ ...current, [reelId]: URL.createObjectURL(file) }));
    writeEpisode(zone, { reelId, reelName: file.name });
    if (previous && previous !== reelId) {
      const stillUsed = board.items.some((item) => item.kind === "image" && item.imageId === previous);
      if (!stillUsed) forgetImage(previous);
    }
  }

  async function addEpisodePhotos(zone: string, files: File[]) {
    const images = files.filter((file) => file.type.startsWith("image/"));
    if (!images.length) return;
    const ids: string[] = [];
    const nextUrls: Record<string, string> = {};
    for (const file of images) {
      const blob = await compressImage(file);
      const imageId = newId();
      await putImage(imageId, blob);
      nextUrls[imageId] = URL.createObjectURL(blob);
      ids.push(imageId);
    }
    setUrls((current) => ({ ...current, ...nextUrls }));
    setBoard((current) => {
      const episodes = current.episodes ?? [];
      const existing = episodes.find((episode) => episode.zone === zone);
      const next = {
        zone,
        script: "",
        shotlist: "",
        ...existing,
        imageIds: [...(existing?.imageIds ?? []), ...ids],
      };
      return {
        ...current,
        episodes: existing
          ? episodes.map((episode) => (episode.zone === zone ? next : episode))
          : [...episodes, next],
      };
    });
  }

  function removeEpisodePhoto(zone: string, imageId: string) {
    const keptOnBoard = board.items.some((item) => item.kind === "image" && item.imageId === imageId);
    const keptInFolder = media.some((asset) => asset.id === imageId);
    const keptOnSheet = board.sheets.some((sheet) => sheet.product?.imageId === imageId);
    const keptInEpisode = (board.episodes ?? []).some(
      (episode) => episode.zone !== zone && episode.imageIds.includes(imageId),
    );
    if (!keptOnBoard && !keptInFolder && !keptOnSheet && !keptInEpisode) forgetImage(imageId);
    writeEpisode(zone, {
      imageIds: episodeBrief(zone).imageIds.filter((id) => id !== imageId),
    });
  }

  function addNote(zone: string, color: NoteColor = noteColor) {
    const count = board.items.filter((item) => item.zone === zone).length;
    const onCanvas = zone === "canvas";
    const note: NoteItem = {
      id: newId(),
      kind: "note",
      zone,
      text: "",
      color,
      x: onCanvas ? 36 + (count % 4) * 28 : 8 + (count % 3) * 18,
      y: onCanvas ? 88 + (count % 4) * 24 : 18 + (count % 3) * 16,
    };
    setNoteColor(color);
    setBoard((current) => ({ ...current, items: [...current.items, note] }));
    setSelectedId(note.id);
    setActiveZone(zone);
  }

  function addText(zone: string, font: TextFont) {
    const count = board.items.filter((item) => item.zone === zone).length;
    const onCanvas = zone === "canvas";
    const face = FONTS.find((entry) => entry.id === font);
    const text: TextItem = {
      id: newId(),
      kind: "text",
      zone,
      text: face?.name ?? "Type",
      font,
      x: onCanvas ? 48 + (count % 4) * 28 : 6 + (count % 3) * 16,
      y: onCanvas ? 96 + (count % 4) * 24 : 12 + (count % 3) * 14,
    };
    setBoard((current) => ({ ...current, items: [...current.items, text] }));
    setSelectedId(text.id);
    setActiveZone(zone);
  }

  async function addImages(
    files: File[],
    zone: string,
    at?: { x: number; y: number },
  ) {
    const images = files.filter((file) => file.type.startsWith("image/"));
    if (!images.length) return;

    const onCanvas = zone === "canvas";
    const made: ImageItem[] = [];
    const nextUrls: Record<string, string> = {};

    for (const [index, file] of images.entries()) {
      const blob = await compressImage(file);
      const imageId = newId();
      await putImage(imageId, blob);
      nextUrls[imageId] = URL.createObjectURL(blob);
      made.push({
        id: newId(),
        kind: "image",
        zone,
        imageId,
        x: onCanvas ? (at?.x ?? 160) + index * 36 : 4 + (index % 3) * 24,
        y: onCanvas ? (at?.y ?? 140) + index * 28 : 10 + (index % 3) * 16,
        w: onCanvas ? 280 : 46,
      });
    }

    setUrls((current) => ({ ...current, ...nextUrls }));
    setBoard((current) => ({ ...current, items: [...current.items, ...made] }));
    setSelectedId(made[made.length - 1]?.id ?? null);
    setActiveZone(zone);
  }

  function itemsIn(zone: string) {
    return board.items.filter((item) => item.zone === zone);
  }

  async function addSheetFromLink(raw: string) {
    const link = raw.trim();
    if (!link || extracting) return;
    setExtracting(true);
    setExtractNote("Reading the product and who the market ignores…");
    try {
      const response = await fetch("/api/moodboard/product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: link }),
      });
      const data = (await response.json()) as {
        error?: string;
        url: string;
        name: string;
        brand: string;
        model: string;
        year: string;
        price: string;
        image: string;
        personas: SheetPersona[];
      };
      if (!response.ok) throw new Error(data.error || "Couldn’t read that product.");
      const imageId = newId();
      if (data.image) {
        const blob = await cutoutProduct(data.image).catch(async () => {
          const fetched = await fetch(data.image);
          return fetched.blob();
        });
        await putImage(imageId, blob);
        setUrls((current) => ({ ...current, [imageId]: URL.createObjectURL(blob) }));
      }
      setBoard((current) => {
        const last = current.sheets.reduce<(typeof current.sheets)[number] | null>(
          (far, entry) => (!far || entry.x > far.x ? entry : far),
          null,
        );
        const sheet: BoardSheet = {
          id: newId(),
          x: last ? last.x + SHEET_STEP : 72,
          y: last ? last.y : 168,
          product: {
            url: data.url,
            name: data.name,
            brand: data.brand || project.name,
            model: data.model,
            year: data.year,
            price: data.price,
            imageId: data.image ? imageId : "",
            personas: data.personas ?? [],
          },
        };
        return {
          ...current,
          sheets: [...current.sheets, sheet],
          camera: {
            ...current.camera,
            x: 120 - sheet.x * current.camera.zoom,
          },
        };
      });
      setProductLink("");
      setExtractNote("");
    } catch (error) {
      setExtractNote(error instanceof Error ? error.message : "Couldn’t read that product.");
    } finally {
      setExtracting(false);
    }
  }

  function renderPiece(item: BoardItem) {
    return (
      <BoardPiece
        key={item.id}
        item={item}
        url={item.kind === "image" ? urls[item.imageId] : undefined}
        selected={selectedId === item.id}
        pixels={item.zone === "canvas"}
        zoom={item.zone === "canvas" ? 1 : board.camera.zoom}
        toWorld={worldPoint}
        onSelect={() => setSelectedId(item.id)}
        onChange={(next) => updateItem(item.id, next)}
        onDelete={() => removeItem(item.id)}
      />
    );
  }

  const searchQuery = productLink.trim();
  const searching = searchQuery.length > 0 && !/^https?:\/\//i.test(searchQuery);
  const searchMatches = searching
    ? board.sheets
        .map((sheet) => {
          const title = sheetTitle(
            sheet,
            project.name,
            !sheet.product && project.slug === "patagonia" && sheet.id === "primary",
          );
          return { sheet, title, score: scoreName(title, searchQuery) };
        })
        .filter((entry) => entry.score > 0)
        .sort((a, b) => b.score - a.score || a.sheet.x - b.sheet.x)
    : [];
  const searchTargetId = searchMatches[0]?.sheet.id ?? null;

  useEffect(() => {
    if (!searchTargetId) {
      setFocusedSheetId(null);
      return;
    }
    const sheet = board.sheets.find((entry) => entry.id === searchTargetId);
    if (sheet) focusSheet(sheet);
  }, [searchTargetId]);

  const shown =
    board.sheets.find((entry) => entry.id === focusedSheetId) ?? board.sheets[0] ?? null;

  return (
    <section
      ref={viewportRef}
      className="fixed inset-0 z-20 flex overflow-hidden bg-[#1c1c1c] text-[#1c1c1c]"
    >
      <div className="flex min-h-0 w-full">
          <MoodboardNav />

          <div
            className="relative z-10 flex min-w-0 flex-1 flex-col overflow-hidden bg-[#f5f5f5] text-[#1c1c1c]"
          >
            <header className="px-5 pt-5 pb-2 md:px-7">
              <MoodboardBack fallback="/product/clients" />
              <h1 className="mt-4 text-[1.7rem] leading-none font-semibold tracking-[-0.04em]">Overview</h1>
            </header>

            {shown ? (
              <div className="relative min-h-0 flex-1 overflow-y-auto">
                <SheetDashboard
                  sheet={shown}
                  projectSlug={project.slug}
                  projectName={project.name}
                  urls={urls}
                  episodes={board.episodes ?? []}
                  accent={board.theme.accent}
                  onOpen={(id) => {
                    const zone = shown.id === "primary" ? id : `${shown.id}:${id}`;
                    setEpisodeZone(zone);
                    setEpisodeMinimized(false);
                  }}
                  pieces={
                    <div data-zone="canvas" className="pointer-events-none absolute inset-0 z-20">
                      {board.items.filter((item) => item.zone === "canvas").map(renderPiece)}
                    </div>
                  }
                />
              </div>
            ) : (
              <p className="px-7 py-10 text-[14px] font-medium text-[#1c1c1c]/50">
                Paste a product link.
              </p>
            )}
          </div>
      </div>

      <ParkedTabs />
      {episodeZone ? (
        <EpisodeWindow
          title={episodeTitle(episodeZone, project.slug)}
          brief={episodeBrief(episodeZone)}
          urls={urls}
          minimized={episodeMinimized}
          onMinimize={() => setEpisodeMinimized(true)}
          onRestore={() => setEpisodeMinimized(false)}
          onIdea={(idea) => writeEpisode(episodeZone, { idea })}
          onScript={(script) => writeEpisode(episodeZone, { script })}
          onReel={(file) => void setEpisodeReel(episodeZone, file)}
          onClose={() => {
            setEpisodeZone(null);
            setEpisodeMinimized(false);
          }}
        />
      ) : null}
      <input
        ref={mediaRef}
        type="file"
        accept="image/*,.svg"
        multiple
        className="hidden"
        onChange={(event) => {
          const files = [...(event.target.files ?? [])];
          const kind = mediaKindRef.current;
          event.target.value = "";
          void addMediaFiles(files, kind);
        }}
      />
    </section>
  );
}

function LinkArrow() {
  return (
    <svg viewBox="0 0 12 12" className="h-3 w-3 shrink-0 text-[#1c1c1c]/45" aria-hidden>
      <path d="M3.2 8.8 8.8 3.2M5 3.2h3.8V7" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type OverviewReel = {
  id: string;
  url: string;
  title: string;
  image: string;
};

type OverviewAudience = {
  id: string;
  name: string;
  age: string;
  city: string;
  role: string;
  pain: string;
  solves: string;
  neglected: boolean;
  portrait?: string;
  geography: string;
  line: string;
  habits: string;
  traits: string;
  work: string;
  friends: string;
  elseDoes: string;
  income: string;
  dreams: string;
  watches: string;
  reels: OverviewReel[];
};

function blankAudienceProfile(): Pick<
  OverviewAudience,
  | "geography"
  | "line"
  | "habits"
  | "traits"
  | "work"
  | "friends"
  | "elseDoes"
  | "income"
  | "dreams"
  | "watches"
  | "reels"
> {
  return {
    geography: "",
    line: "",
    habits: "",
    traits: "",
    work: "",
    friends: "",
    elseDoes: "",
    income: "",
    dreams: "",
    watches: "",
    reels: [],
  };
}

function profileFromPerson(person: {
  id?: string;
  city?: string;
  role?: string;
  line?: string;
  solves?: string;
  geography?: string;
  habits?: string[];
  traits?: string[];
  watches?: string;
  references?: { title: string; url: string; image: string }[];
}): ReturnType<typeof blankAudienceProfile> {
  const week = audienceWeek({
    role: person.role || "",
    city: person.city || "",
    line: person.line || "",
    solves: person.solves || "",
  });
  return {
    geography: person.geography?.trim() || (person.city ? `Lives in ${person.city}.` : ""),
    line: person.line || "",
    habits: (person.habits ?? []).join("\n"),
    traits: (person.traits ?? []).join("\n"),
    work: week.work,
    friends: week.friends,
    elseDoes: week.elseDoes,
    income: week.income,
    dreams: week.dreams,
    watches: person.watches || "",
    reels: (person.references ?? []).map((reel, index) => ({
      id: `${person.id || "reel"}-${index}`,
      url: reel.url,
      title: reel.title,
      image: reel.image,
    })),
  };
}

function mergeSavedProfile(slug: string, audiences: OverviewAudience[]): OverviewAudience[] {
  const catalog = audiencesForSlug(slug) ?? [];
  return audiences.map((entry) => {
    const source = catalog.find((person) => person.id === entry.id);
    if (!source) return { ...blankAudienceProfile(), ...entry, reels: entry.reels ?? [] };
    const filled = profileFromPerson(source);
    const text = (key: keyof typeof filled) => {
      const current = entry[key];
      return typeof current === "string" && current.trim() ? current : filled[key];
    };
    return {
      ...entry,
      geography: text("geography") as string,
      line: text("line") as string,
      habits: text("habits") as string,
      traits: text("traits") as string,
      work: text("work") as string,
      friends: text("friends") as string,
      elseDoes: text("elseDoes") as string,
      income: text("income") as string,
      dreams: text("dreams") as string,
      watches: text("watches") as string,
      reels: entry.reels?.length ? entry.reels : filled.reels,
    };
  });
}

type OverviewPrice = {
  id: string;
  shop: string;
  amount: string;
  url: string;
  note: string;
};

type OverviewSeries = {
  id: string;
  name: string;
  target: string;
  idea: string;
};

type OverviewDraft = {
  productName: string;
  brand: string;
  series: OverviewSeries[];
  similarName: string;
  similarUrl: string;
  prices: OverviewPrice[];
  priceNote: string;
  average: string;
  audiences: OverviewAudience[];
  /** Episode ids shown in the grid, in order. Missing means the default ten. */
  episodeIds?: string[];
};

function seriesFromSaved(parsed: Partial<OverviewDraft> & { seriesName?: string; target?: string; idea?: string }) {
  if (Array.isArray(parsed.series)) {
    return parsed.series.flatMap((entry) => {
      if (!entry || typeof entry.id !== "string" || typeof entry.name !== "string") return [];
      return [
        {
          id: entry.id,
          name: entry.name,
          target: typeof entry.target === "string" ? entry.target : "",
          idea: typeof entry.idea === "string" ? entry.idea : "",
        },
      ];
    });
  }
  if (typeof parsed.seriesName === "string") {
    return [
      {
        id: "series-1",
        name: parsed.seriesName,
        target: typeof parsed.target === "string" ? parsed.target : "",
        idea: typeof parsed.idea === "string" ? parsed.idea : "",
      },
    ];
  }
  return [];
}

function overviewStorageKey(slug: string, sheetId: string) {
  return `nau-moodboard-overview:${slug}:${sheetId}`;
}

function readOverview(slug: string, sheetId: string): OverviewDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const saved = localStorage.getItem(overviewStorageKey(slug, sheetId));
    if (!saved) return null;
    const parsed = JSON.parse(saved) as Partial<OverviewDraft> & {
      seriesName?: string;
      target?: string;
      idea?: string;
    };
    if (!parsed || typeof parsed !== "object") return null;
    if (typeof parsed.productName !== "string") return null;
    if (!Array.isArray(parsed.prices) || !Array.isArray(parsed.audiences)) return null;
    const series = seriesFromSaved(parsed);
    if (!Array.isArray(parsed.series) && typeof parsed.seriesName !== "string") return null;
    return {
      productName: parsed.productName,
      brand: typeof parsed.brand === "string" ? parsed.brand : "",
      series,
      similarName:
        typeof parsed.similarName === "string"
          ? parsed.similarName
          : slug === "explorers"
            ? "Dan Snow"
            : "",
      similarUrl:
        typeof parsed.similarUrl === "string"
          ? parsed.similarUrl
          : slug === "explorers"
            ? "https://www.instagram.com/thehistoryguy/"
            : "",
      priceNote: typeof parsed.priceNote === "string" ? parsed.priceNote : "",
      average: typeof parsed.average === "string" ? parsed.average : "",
      episodeIds: Array.isArray(parsed.episodeIds)
        ? parsed.episodeIds.filter((id): id is string => typeof id === "string" && /^episode-\d+$/.test(id))
        : undefined,
      prices: parsed.prices.flatMap((entry) => {
        if (!entry || typeof entry.id !== "string" || typeof entry.shop !== "string" || typeof entry.amount !== "string") {
          return [];
        }
        return [
          {
            id: entry.id,
            shop: entry.shop,
            amount: entry.amount,
            url: typeof entry.url === "string" ? entry.url : "",
            note: typeof entry.note === "string" ? entry.note : "",
          },
        ];
      }),
      audiences: mergeSavedProfile(slug, parsed.audiences.flatMap((entry) => {
        if (!entry || typeof entry.id !== "string" || typeof entry.name !== "string") return [];
        return [
          {
            id: entry.id,
            name: entry.name,
            age: typeof entry.age === "string" ? entry.age : "",
            city: typeof entry.city === "string" ? entry.city : "",
            role: typeof entry.role === "string" ? entry.role : "",
            pain: typeof entry.pain === "string" ? entry.pain : "",
            solves: typeof entry.solves === "string" ? entry.solves : "",
            neglected: Boolean(entry.neglected),
            portrait: typeof entry.portrait === "string" ? entry.portrait : undefined,
            geography: typeof entry.geography === "string" ? entry.geography : "",
            line: typeof entry.line === "string" ? entry.line : "",
            habits: typeof entry.habits === "string" ? entry.habits : "",
            traits: typeof entry.traits === "string" ? entry.traits : "",
            work: typeof entry.work === "string" ? entry.work : "",
            friends: typeof entry.friends === "string" ? entry.friends : "",
            elseDoes: typeof entry.elseDoes === "string" ? entry.elseDoes : "",
            income: typeof entry.income === "string" ? entry.income : "",
            dreams: typeof entry.dreams === "string" ? entry.dreams : "",
            watches: typeof entry.watches === "string" ? entry.watches : "",
            reels: Array.isArray(entry.reels)
              ? entry.reels.flatMap((reel) => {
                  if (!reel || typeof reel.id !== "string" || typeof reel.url !== "string") return [];
                  return [
                    {
                      id: reel.id,
                      url: reel.url,
                      title: typeof reel.title === "string" ? reel.title : "",
                      image: typeof reel.image === "string" ? reel.image : "",
                    },
                  ];
                })
              : [],
          },
        ];
      })),
    };
  } catch {
    return null;
  }
}

function writeOverview(slug: string, sheetId: string, draft: OverviewDraft) {
  try {
    localStorage.setItem(overviewStorageKey(slug, sheetId), JSON.stringify(draft));
  } catch {
    /* the fields stay editable for this visit */
  }
}

function OverviewField({
  value,
  onChange,
  label,
  className,
  multiline,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  className?: string;
  multiline?: boolean;
}) {
  const areaRef = useRef<HTMLTextAreaElement>(null);
  const shared =
    "rounded-[8px] border border-transparent bg-transparent px-1.5 py-0.5 outline-none transition-colors placeholder:text-[#1c1c1c]/28 hover:border-black/10 focus:border-black/15 focus:bg-white";
  useLayoutEffect(() => {
    const node = areaRef.current;
    if (!node) return;
    let lastWidth = -1;
    const fit = () => {
      const width = node.clientWidth;
      if (width === 0 || width === lastWidth) return;
      lastWidth = width;
      node.style.height = "0px";
      const border = node.offsetHeight - node.clientHeight;
      node.style.height = `${node.scrollHeight + border}px`;
    };
    fit();
    const parent = node.parentElement;
    if (!parent) return;
    const observer = new ResizeObserver(fit);
    observer.observe(parent);
    return () => observer.disconnect();
  }, [value]);
  if (multiline) {
    return (
      <textarea
        ref={areaRef}
        aria-label={label}
        value={value}
        rows={1}
        onChange={(event) => onChange(event.target.value)}
        placeholder={label}
        className={`${shared} w-full min-w-0 resize-none overflow-hidden leading-snug break-normal ${className ?? ""}`}
      />
    );
  }
  return (
    <input
      aria-label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={label}
      className={`${shared} ${className ?? ""}`}
    />
  );
}

const FACE_SEEDS = [
  "avery-lane",
  "blair-cole",
  "casey-nguyen",
  "drew-okonkwo",
  "ellis-berg",
  "harper-silva",
  "indie-markov",
  "jordan-adebayo",
  "kai-moreau",
  "logan-petrova",
  "morgan-cho",
  "nico-alvarez",
  "parker-schmidt",
  "quinn-ibrahim",
  "reese-dalton",
  "sage-okada",
];

function faceUrl(seed: string) {
  return `https://api.dicebear.com/9.x/notionists/png?seed=${encodeURIComponent(seed)}&size=256`;
}

function FaceMenu({
  anchor,
  selected,
  onPick,
  onClose,
}: {
  anchor: DOMRect;
  selected?: string;
  onPick: (portrait: string) => void;
  onClose: () => void;
}) {
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    function onPointer(event: MouseEvent) {
      if (menuRef.current?.contains(event.target as Node)) return;
      onClose();
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointer);
    };
  }, [onClose]);
  const width = 248;
  const margin = 12;
  const viewW = document.documentElement.clientWidth;
  const viewH = document.documentElement.clientHeight;
  let left = anchor.left;
  if (left + width > viewW - margin) left = viewW - width - margin;
  if (left < margin) left = margin;
  const menuHeight = 228;
  let top = anchor.bottom + 8;
  if (top + menuHeight > viewH - margin) top = Math.max(margin, anchor.top - menuHeight - 8);
  return createPortal(
    <div
      ref={menuRef}
      role="menu"
      aria-label="Avatar faces"
      style={{ top, left, width }}
      className="fixed z-50 rounded-[16px] bg-white p-2 shadow-[0_16px_40px_rgba(10,10,10,0.16)]"
    >
      <div className="grid grid-cols-4 gap-1.5">
        {FACE_SEEDS.map((seed) => {
          const portrait = faceUrl(seed);
          const active = selected === portrait;
          return (
            <button
              key={seed}
              type="button"
              role="menuitem"
              aria-label={`Face ${seed.split("-")[0]}`}
              aria-pressed={active}
              onClick={() => onPick(portrait)}
              className={`flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#f3f3f3] ${
                active ? "ring-2 ring-[#1c1c1c]" : "ring-1 ring-transparent hover:ring-black/15"
              }`}
            >
              <img src={portrait} alt="" className="h-full w-full object-cover" />
            </button>
          );
        })}
      </div>
    </div>,
    document.body,
  );
}

function audienceMeta(person: OverviewAudience) {
  return [person.age, person.city, person.role].filter(Boolean).join(" · ");
}

function parseAudienceMeta(value: string) {
  const parts = value.split("·").map((part) => part.trim());
  if (parts.length >= 3) {
    return { age: parts[0], city: parts[1], role: parts.slice(2).join(" · ") };
  }
  if (parts.length === 2) return { age: parts[0], city: parts[1], role: "" };
  return { age: "", city: "", role: value.trim() };
}

const AUDIENCE_PROFILE: {
  key: "geography" | "line" | "habits" | "traits" | "work" | "friends" | "elseDoes" | "income" | "dreams";
  label: string;
}[] = [
  { key: "geography", label: "Geography" },
  { key: "line", label: "Line" },
  { key: "habits", label: "Buying habits" },
  { key: "traits", label: "Characteristics" },
  { key: "work", label: "Where she works" },
  { key: "friends", label: "Her friends" },
  { key: "elseDoes", label: "What else she does" },
  { key: "income", label: "What she earns" },
  { key: "dreams", label: "What she wants" },
];

function ReelFrame({
  reel,
  onRemove,
}: {
  reel: OverviewReel;
  onRemove: () => void;
}) {
  let host = reel.url;
  try {
    host = new URL(reel.url).hostname.replace(/^www\./, "");
  } catch {
    host = reel.url;
  }
  return (
    <div className="relative w-[6.6rem] shrink-0">
      <a
        href={reel.url}
        target="_blank"
        rel="noreferrer"
        className="relative block aspect-[9/16] overflow-hidden rounded-[14px] bg-[#111] text-white"
      >
        {reel.image ? <img src={reel.image} alt="" className="h-full w-full object-cover" /> : null}
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-2 pt-6 pb-2">
          <span className="block text-[9px] font-semibold tracking-[0.08em] uppercase opacity-70">{host}</span>
          <span className="mt-0.5 line-clamp-3 block text-[11px] leading-tight font-semibold">
            {reel.title || "Reel"}
          </span>
        </span>
      </a>
      <button
        type="button"
        onClick={onRemove}
        aria-label="Remove reel"
        className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/70 text-[12px] leading-none text-white"
      >
        ×
      </button>
    </div>
  );
}

function AudienceSidePanel({
  person,
  minimized,
  onChange,
  onMinimize,
  onRestore,
  onClose,
}: {
  person: OverviewAudience;
  minimized: boolean;
  onChange: (patch: Partial<OverviewAudience>) => void;
  onMinimize: () => void;
  onRestore: () => void;
  onClose: () => void;
}) {
  const [reelUrl, setReelUrl] = useState("");
  const [reelNote, setReelNote] = useState("");
  const photo = portraitFor(person.name, {
    portrait: person.portrait,
    id: person.id || person.name,
  });
  useParkedTab(minimized ? `audience:${person.id}` : null, person.name || "Customer", onRestore, onClose);
  useEffect(() => {
    if (minimized) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [minimized, onClose]);

  if (minimized || typeof document === "undefined") return null;

  return createPortal(
    <aside
      role="dialog"
      aria-modal="false"
      aria-labelledby={`audience-panel-${person.id}`}
      className="fixed inset-y-0 right-0 z-[80] flex w-full max-w-[26rem] flex-col border-l border-black/5 bg-[#f5f5f5] text-[#1c1c1c] shadow-[-24px_0_60px_rgba(0,0,0,0.18)]"
    >
      <header className="flex items-center gap-3 px-5 pt-5 pb-3">
        <span className="block h-11 w-11 shrink-0 overflow-hidden rounded-full bg-white">
          <img src={photo} alt="" className="h-full w-full object-cover object-center" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-[#1c1c1c]/40 uppercase">Audience</p>
          <h2 id={`audience-panel-${person.id}`} className="truncate text-[18px] leading-tight font-semibold tracking-[-0.04em]">
            {person.name || "Customer"}
          </h2>
        </div>
        <button
          type="button"
          onClick={onMinimize}
          aria-label="Minimise"
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#1c1c1c]/55 hover:bg-black/5"
        >
          <MinimiseIcon />
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex h-8 w-8 items-center justify-center rounded-full text-[18px] text-[#1c1c1c]/55 hover:bg-black/5"
        >
          ×
        </button>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6">
        {(
          [
            { title: "About her", fields: AUDIENCE_PROFILE.filter((field) => field.key === "geography" || field.key === "line") },
            { title: "How she buys", fields: AUDIENCE_PROFILE.filter((field) => field.key === "habits" || field.key === "traits") },
            {
              title: "Her week",
              fields: AUDIENCE_PROFILE.filter((field) =>
                field.key === "work" || field.key === "friends" || field.key === "elseDoes" || field.key === "income" || field.key === "dreams",
              ),
            },
          ] as const
        ).map((group) => (
          <section key={group.title} className="mt-4 border-t border-black/5 pt-3 first:mt-0 first:border-t-0 first:pt-0">
            <h3 className="text-[13px] font-semibold tracking-[-0.03em]">{group.title}</h3>
            {group.fields.map((field) => (
              <div key={field.key} className="mt-2.5">
                <p className="text-[10px] font-semibold tracking-[0.12em] text-[#1c1c1c]/40 uppercase">{field.label}</p>
                <OverviewField
                  label={field.label}
                  multiline
                  value={person[field.key]}
                  onChange={(next) => onChange({ [field.key]: next })}
                  className="mt-0.5 w-full text-[14px] leading-snug font-medium"
                />
              </div>
            ))}
          </section>
        ))}
        <section className="mt-4 border-t border-black/5 pt-3">
          <h3 className="text-[13px] font-semibold tracking-[-0.03em]">What she watches</h3>
          <div className="mt-2.5">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-[#1c1c1c]/40 uppercase">Preferred social</p>
          <OverviewField
            label="Preferred social"
            multiline
            value={person.watches}
            onChange={(watches) => onChange({ watches })}
            className="mt-0.5 w-full text-[14px] leading-snug font-medium"
          />
        </div>
        <form
          className="mt-3 flex items-center gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            const url = reelUrl.trim();
            if (!url) return;
            setReelNote("Reading the link…");
            void fetch(`/api/moodboard/link-preview?url=${encodeURIComponent(url)}`)
              .then(async (response) => {
                const data = (await response.json()) as { url?: string; title?: string; image?: string; error?: string };
                if (!response.ok || !data.url) {
                  setReelNote(data.error || "Couldn’t preview that link.");
                  return;
                }
                onChange({
                  reels: [
                    ...(person.reels ?? []),
                    {
                      id: crypto.randomUUID(),
                      url: data.url,
                      title: data.title || "",
                      image: data.image || "",
                    },
                  ],
                });
                setReelUrl("");
                setReelNote("");
              })
              .catch(() => setReelNote("Couldn’t preview that link."));
          }}
        >
          <input
            aria-label="Social link"
            value={reelUrl}
            onChange={(event) => setReelUrl(event.target.value)}
            placeholder="Paste a link"
            className="min-w-0 flex-1 rounded-[10px] border border-black/10 bg-white px-3 py-2 text-[13px] font-medium outline-none"
          />
          <button type="submit" className="shrink-0 text-[13px] font-semibold text-[#1c1c1c]/55 hover:text-[#1c1c1c]">
            Add
          </button>
        </form>
        {reelNote ? <p className="mt-1 text-[12px] font-medium text-[#1c1c1c]/45">{reelNote}</p> : null}
        {person.reels?.length ? (
          <div className="mt-3 flex flex-wrap gap-2 pb-1">
            {person.reels.map((reel) => (
              <ReelFrame
                key={reel.id}
                reel={reel}
                onRemove={() => onChange({ reels: person.reels.filter((item) => item.id !== reel.id) })}
              />
            ))}
          </div>
        ) : null}
        </section>
      </div>
    </aside>,
    document.body,
  );
}

function AudienceCard({
  person,
  faceOpen,
  expanded,
  onFaceOpen,
  onExpand,
  onChange,
  onRemove,
}: {
  person: OverviewAudience;
  faceOpen: boolean;
  expanded: boolean;
  onFaceOpen: (open: boolean) => void;
  onExpand: () => void;
  onChange: (patch: Partial<OverviewAudience>) => void;
  onRemove: () => void;
}) {
  const faceButton = useRef<HTMLButtonElement>(null);
  const [faceAnchor, setFaceAnchor] = useState<DOMRect | null>(null);
  const photo = portraitFor(person.name, {
    portrait: person.portrait,
    id: person.id || person.name,
  });
  useEffect(() => {
    if (!faceOpen) return;
    function place() {
      setFaceAnchor(faceButton.current?.getBoundingClientRect() ?? null);
    }
    place();
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
    };
  }, [faceOpen]);
  return (
    <article
      className={`group flex w-full shrink-0 flex-col rounded-[16px] bg-[#f6f6f6] p-3 text-left ${
        person.neglected ? "animate-customer-pulse" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="relative shrink-0">
          {person.neglected ? (
            <span className="absolute -top-0.5 -right-0.5 z-10 flex h-3 w-3" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1c1c1c] opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-[#1c1c1c]" />
            </span>
          ) : null}
          <button
            ref={faceButton}
            type="button"
            onMouseDown={(event) => event.stopPropagation()}
            onClick={() => onFaceOpen(!faceOpen)}
            aria-label={person.name ? `Choose a face for ${person.name}` : "Choose a face"}
            aria-expanded={faceOpen}
            className="flex h-10 w-10 overflow-hidden rounded-full bg-white"
          >
            <img src={photo} alt="" className="h-full w-full object-cover object-center" />
          </button>
          {faceOpen && faceAnchor ? (
            <FaceMenu
              anchor={faceAnchor}
              selected={person.portrait}
              onPick={(portrait) => {
                onChange({ portrait });
                onFaceOpen(false);
              }}
              onClose={() => onFaceOpen(false)}
            />
          ) : null}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-2">
            <OverviewField
              label="Name"
              value={person.name}
              onChange={(name) => onChange({ name })}
              className="min-w-0 flex-1 text-[14px] font-semibold tracking-[-0.03em]"
            />
            <button
              type="button"
              onClick={onRemove}
              aria-label={person.name ? `Remove ${person.name}` : "Remove audience"}
              className="mt-0.5 shrink-0 text-[14px] leading-none font-medium text-[#1c1c1c]/35 hover:text-[#1c1c1c]"
            >
              ×
            </button>
          </div>
          <OverviewField
            label="Age, city, and role"
            multiline
            value={audienceMeta(person)}
            onChange={(meta) => onChange(parseAudienceMeta(meta))}
            className="mt-0.5 w-full text-[12px] font-medium text-[#1c1c1c]/50"
          />
        </div>
      </div>
      <div className="mt-2.5">
        <p className="text-[10px] font-semibold tracking-[0.12em] text-[#1c1c1c]/40 uppercase">Pain</p>
        <OverviewField
          label="Pain"
          multiline
          value={person.pain}
          onChange={(pain) => onChange({ pain })}
          className="mt-0.5 w-full text-[12px] leading-snug font-medium text-[#1c1c1c]/80"
        />
      </div>
      <div className="mt-2">
        <p className="text-[10px] font-semibold tracking-[0.12em] text-[#1c1c1c]/40 uppercase">The problem this solves</p>
        <OverviewField
          label="The problem this solves"
          multiline
          value={person.solves}
          onChange={(solves) => onChange({ solves })}
          className="mt-0.5 w-full text-[12px] leading-snug font-medium text-[#1c1c1c]/80"
        />
      </div>
      <button
        type="button"
        onClick={onExpand}
        aria-expanded={expanded}
        className="mt-2 text-left text-[12px] font-semibold text-[#1c1c1c]/45 hover:text-[#1c1c1c]"
      >
        Expand
      </button>
    </article>
  );
}

function SheetDashboard({
  sheet,
  projectSlug,
  projectName,
  urls,
  accent: _accent,
  onOpen,
  pieces,
}: {
  sheet: BoardSheet;
  projectSlug: string;
  projectName: string;
  urls: Record<string, string>;
  episodes: EpisodeBrief[];
  accent: string;
  onOpen: (id: string) => void;
  pieces?: React.ReactNode;
}) {
  const [faceFor, setFaceFor] = useState<string | null>(null);
  const [profileId, setProfileId] = useState<string | null>(null);
  const [profileMinimized, setProfileMinimized] = useState(false);
  const filled = sheet.product;
  const builtin = !filled && projectSlug === "patagonia" && sheet.id === "primary";
  const nano = builtin;
  const name = filled?.name || (builtin ? "Women's Nano Puff® Jacket" : projectName);
  const image = filled?.imageId ? urls[filled.imageId] || "" : builtin ? "/images/moodboard/nano-puff-84218.png" : "";
  const brand = filled?.brand || projectName;
  const series = seriesItems[projectSlug];
  const productUrl = filled?.url || series?.url || "";
  const productImage = image || series?.image || "";
  const productName = filled?.name || series?.name || name;
  const quotes = series?.quotes ?? [];
  const average = averageQuote(quotes);
  const catalog = audiencesForSlug(projectSlug) ?? [];
  const analysed = filled?.personas?.some((person) => person.pain) ? filled.personas : null;
  const buyers = (analysed ?? catalog).filter((person) => person.pain).map((person) => {
    const match = catalog.find((entry) => entry.name === person.name);
    return {
      ...person,
      watches: person.watches || match?.watches,
      references: person.references?.length ? person.references : match?.references,
      geography: person.geography || match?.geography,
      line: person.line || match?.line,
      habits: person.habits?.length ? person.habits : match?.habits,
      traits: person.traits?.length ? person.traits : match?.traits,
    };
  });
  const people = [...buyers.filter((person) => person.neglected), ...buyers.filter((person) => !person.neglected)];
  const lead = people[0];
  const brief = seriesBriefFor(projectSlug, lead);
  const explorers = projectSlug === "explorers";
  const seriesCover = explorers ? EXPLORERS_SERIES.cover : productImage;
  const [overview, setOverview] = useState<OverviewDraft | null>(null);
  const episodeIds = overview?.episodeIds ?? EPISODES.map((cell) => cell.id);
  const rows = episodeIds.map((id, position) => {
    const index = episodeNumber(id) - 1;
    const label = `Episode ${index + 1}`;
    return {
      id,
      number: String(position + 1).padStart(2, "0"),
      label: nano
        ? NANO_SERIES.episodes[index] ?? label
        : explorers
          ? EXPLORERS_SERIES.episodes[index]?.title ?? label
          : label,
      cover: explorers ? EXPLORERS_SERIES.episodes[index]?.cover : undefined,
    };
  });

  const seedRef = useRef<OverviewDraft | null>(null);
  seedRef.current = {
    productName: explorers ? EXPLORERS_SERIES.name : productName,
    brand: explorers ? EXPLORERS_SERIES.line : brand,
    series: [
      {
        id: "series-1",
        name: brief.name,
        target: brief.problem,
        idea: brief.idea,
      },
    ],
    similarName: explorers ? "Dan Snow" : "",
    similarUrl: explorers ? "https://www.instagram.com/thehistoryguy/" : "",
    prices: quotes.map((quote) => ({
      id: quote.url || quote.shop,
      shop: quote.shop,
      amount: money(quote.price, quote.currency),
      url: quote.url,
      note: quote.note ?? "",
    })),
    priceNote: series?.priceNote ?? "",
    average: average ? money(average.price, average.currency) : "",
    audiences: people.map((person) => ({
      id: person.id || person.name,
      name: person.name,
      age: person.age ? String(person.age) : "",
      city: person.city,
      role: person.role,
      pain: person.pain ?? "",
      solves: person.solves ?? "",
      neglected: Boolean(person.neglected),
      portrait: person.portrait,
      ...profileFromPerson(person),
    })),
  };
  useEffect(() => {
    setOverview(readOverview(projectSlug, sheet.id) ?? seedRef.current);
  }, [projectSlug, sheet.id]);
  const draft = overview ?? seedRef.current;
  function commit(next: OverviewDraft) {
    setOverview(next);
    writeOverview(projectSlug, sheet.id, next);
  }
  function patchDraft(patch: Partial<OverviewDraft>) {
    commit({ ...draft, ...patch });
  }
  function addEpisode() {
    const next = Math.max(0, ...episodeIds.map(episodeNumber)) + 1;
    patchDraft({ episodeIds: [...episodeIds, `episode-${next}`] });
  }
  function removeEpisode(id: string) {
    patchDraft({ episodeIds: episodeIds.filter((entry) => entry !== id) });
  }
  const profile = draft.audiences.find((person) => person.id === profileId) ?? null;

  return (
    <div className="relative px-5 pt-3 pb-6 md:px-7">
      <div className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.72fr)]">
        <div className="flex h-full flex-col gap-4">
          <section className={`rounded-[22px] bg-white p-4 shadow-[0_8px_30px_rgba(10,10,10,0.06)] ${explorers ? "flex flex-1 flex-col" : ""}`}>
            <div className={`grid gap-5 ${explorers ? "min-h-0 flex-1 items-stretch lg:grid-cols-[minmax(190px,0.7fr)_minmax(0,1.3fr)]" : "items-start lg:grid-cols-[minmax(280px,0.9fr)_minmax(0,1.1fr)]"}`}>
              {explorers ? (
                <div className="flex min-h-0 flex-col gap-3">
                  <div className="relative min-h-[8.5rem] flex-1 overflow-hidden rounded-[14px] bg-[#f7f7f7]">
                    {seriesCover ? (
                      <img
                        src={seriesCover}
                        alt={EXPLORERS_SERIES.coverAlt}
                        className="absolute inset-0 h-full w-full object-cover object-center"
                      />
                    ) : null}
                  </div>
                  <div>
                    <OverviewField
                      label="Product name"
                      multiline
                      value={draft.productName}
                      onChange={(productName) => patchDraft({ productName })}
                      className="w-full text-[1.2rem] leading-tight font-semibold tracking-[-0.04em]"
                    />
                    <OverviewField
                      label="Brand"
                      multiline
                      value={draft.brand}
                      onChange={(brandName) => patchDraft({ brand: brandName })}
                      className="mt-1 w-full text-[13px] leading-snug font-medium text-[#1c1c1c]/50"
                    />
                  </div>
                </div>
              ) : (
              <div className="min-w-0">
                <div className="flex items-center gap-4">
                  <div className="flex h-36 w-28 shrink-0 items-center justify-center overflow-hidden rounded-[14px] bg-[#f7f7f7]">
                    {seriesCover ? (
                      <img
                        src={seriesCover}
                        alt={series?.alt || productName}
                        className="h-full w-full object-contain p-2"
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <OverviewField
                      label="Product name"
                      multiline
                      value={draft.productName}
                      onChange={(productName) => patchDraft({ productName })}
                      className="w-full text-[1.2rem] leading-tight font-semibold tracking-[-0.04em]"
                    />
                    <OverviewField
                      label="Brand"
                      value={draft.brand}
                      onChange={(brandName) => patchDraft({ brand: brandName })}
                      className="mt-1 w-full text-[13px] font-medium text-[#1c1c1c]/50"
                    />
                  </div>
                </div>
                {productUrl ? (
                  <a
                    href={productUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 flex w-full items-center justify-center rounded-full bg-[#1c1c1c] px-4 py-2 text-[13px] font-semibold tracking-[-0.03em] text-white"
                  >
                    Open the link
                  </a>
                ) : null}
              </div>
              )}
              <div className="min-w-0 lg:border-l lg:border-black/5 lg:pl-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#1c1c1c]/40 uppercase">Series</p>
                  <button
                    type="button"
                    onClick={() =>
                      patchDraft({
                        series: [
                          ...draft.series,
                          { id: crypto.randomUUID(), name: "", target: "", idea: "" },
                        ],
                      })
                    }
                    className="rounded-full bg-[#1c1c1c] px-3 py-1 text-[12px] font-semibold text-white hover:bg-[#1c1c1c]/80"
                  >
                    + Add series
                  </button>
                </div>
                {draft.series.length ? (
                  draft.series.map((entry, index) => (
                    <div key={entry.id} className={index === 0 ? "" : "mt-4 border-t border-black/5 pt-4"}>
                      <div className="mt-1 flex items-start gap-2">
                        <OverviewField
                          label="Series name"
                          value={entry.name}
                          onChange={(name) =>
                            patchDraft({
                              series: draft.series.map((item) =>
                                item.id === entry.id ? { ...item, name } : item,
                              ),
                            })
                          }
                          className="min-w-0 flex-1 text-[1.35rem] leading-tight font-semibold tracking-[-0.04em]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            patchDraft({
                              series: draft.series.filter((item) => item.id !== entry.id),
                            })
                          }
                          aria-label={entry.name ? `Remove ${entry.name}` : "Remove series"}
                          className="mt-2 shrink-0 text-[14px] leading-none font-medium text-[#1c1c1c]/35 hover:text-[#1c1c1c]"
                        >
                          ×
                        </button>
                      </div>
                      <p className="mt-3 text-[11px] font-semibold tracking-[0.14em] text-[#1c1c1c]/40 uppercase">Target</p>
                      <OverviewField
                        label="Who this is for"
                        multiline
                        value={entry.target}
                        onChange={(target) =>
                          patchDraft({
                            series: draft.series.map((item) =>
                              item.id === entry.id ? { ...item, target } : item,
                            ),
                          })
                        }
                        className="mt-1 w-full text-[13px] font-medium text-[#1c1c1c]/75"
                      />
                      <p className="mt-3 text-[11px] font-semibold tracking-[0.14em] text-[#1c1c1c]/40 uppercase">Idea</p>
                      <OverviewField
                        label="The idea"
                        multiline
                        value={entry.idea}
                        onChange={(idea) =>
                          patchDraft({
                            series: draft.series.map((item) =>
                              item.id === entry.id ? { ...item, idea } : item,
                            ),
                          })
                        }
                        className="mt-1 w-full text-[13px] font-medium"
                      />
                    </div>
                  ))
                ) : (
                  <p className="mt-3 text-[13px] font-medium text-[#1c1c1c]/50">Add a series.</p>
                )}
              </div>
            </div>
            {explorers ? (
              <div className="mt-4 grid items-start gap-x-6 border-t border-black/5 pt-3 sm:grid-cols-[12rem_minmax(0,1fr)]">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#1c1c1c]/40 uppercase">Similar creator</p>
                  <OverviewField
                    label="Creator"
                    value={draft.similarName}
                    onChange={(similarName) => patchDraft({ similarName })}
                    className="mt-1 w-full text-[15px] font-semibold tracking-[-0.03em]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] leading-snug font-medium text-[#1c1c1c]/50">
                    History Hit series on explorers, including Shackleton.
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <OverviewField
                      label="Instagram"
                      value={draft.similarUrl}
                      onChange={(similarUrl) => patchDraft({ similarUrl })}
                      className="min-w-0 flex-1 text-[13px] font-medium text-[#1c1c1c]/70"
                    />
                    {draft.similarUrl ? (
                      <a href={draft.similarUrl} target="_blank" rel="noreferrer" aria-label="Open Instagram">
                        <LinkArrow />
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            ) : null}
          </section>

          {explorers ? null : (
            <section className="rounded-[22px] bg-white p-4 shadow-[0_8px_30px_rgba(10,10,10,0.06)]">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[15px] font-semibold tracking-[-0.03em]">Price</h2>
                <button
                  type="button"
                  onClick={() =>
                    patchDraft({
                      prices: [
                        ...draft.prices,
                        { id: crypto.randomUUID(), shop: "", amount: "", url: "", note: "" },
                      ],
                    })
                  }
                  className="text-[12px] font-semibold text-[#1c1c1c]/45 hover:text-[#1c1c1c]"
                >
                  Add a shop
                </button>
              </div>
              {draft.prices.length ? (
                <ul className="mt-3 divide-y divide-black/5">
                  {draft.prices.map((quote) => (
                    <li key={quote.id} className="flex items-start justify-between gap-3 py-2.5">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <OverviewField
                            label="Shop"
                            value={quote.shop}
                            onChange={(shop) =>
                              patchDraft({
                                prices: draft.prices.map((entry) =>
                                  entry.id === quote.id ? { ...entry, shop } : entry,
                                ),
                              })
                            }
                            className="min-w-0 flex-1 text-[14px] font-semibold tracking-[-0.03em]"
                          />
                          {quote.url ? (
                            <a href={quote.url} target="_blank" rel="noreferrer" aria-label={`Open ${quote.shop || "shop"}`}>
                              <LinkArrow />
                            </a>
                          ) : null}
                        </div>
                        {quote.note || !quote.url ? (
                          <OverviewField
                            label="Shop note"
                            value={quote.note}
                            onChange={(note) =>
                              patchDraft({
                                prices: draft.prices.map((entry) =>
                                  entry.id === quote.id ? { ...entry, note } : entry,
                                ),
                              })
                            }
                            className="mt-0.5 w-full text-[12px] font-medium text-[#1c1c1c]/45"
                          />
                        ) : null}
                      </div>
                      <OverviewField
                        label="Price"
                        value={quote.amount}
                        onChange={(amount) =>
                          patchDraft({
                            prices: draft.prices.map((entry) =>
                              entry.id === quote.id ? { ...entry, amount } : entry,
                            ),
                          })
                        }
                        className="w-28 shrink-0 text-right text-[14px] font-semibold tabular-nums"
                      />
                      {quote.url ? null : (
                        <button
                          type="button"
                          onClick={() => {
                            const prices = draft.prices.filter((entry) => entry.id !== quote.id);
                            patchDraft({
                              prices,
                              average: prices.length > 1 ? draft.average : "",
                            });
                          }}
                          aria-label={quote.shop ? `Remove ${quote.shop}` : "Remove shop"}
                          className="mt-1 shrink-0 text-[14px] leading-none font-medium text-[#1c1c1c]/35 hover:text-[#1c1c1c]"
                        >
                          ×
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-[13px] font-medium text-[#1c1c1c]/50">Add a shop and a price.</p>
              )}
              {draft.average || draft.prices.length > 1 ? (
                <div className="mt-1 flex items-center justify-between gap-3 border-t border-black/10 pt-3">
                  <span className="text-[13px] font-semibold tracking-[-0.03em]">Average</span>
                  <OverviewField
                    label="Average"
                    value={draft.average}
                    onChange={(next) => patchDraft({ average: next })}
                    className="w-32 text-right text-[1.15rem] font-semibold tracking-[-0.04em] tabular-nums"
                  />
                </div>
              ) : null}
              <OverviewField
                label="Price note"
                multiline
                value={draft.priceNote}
                onChange={(priceNote) => patchDraft({ priceNote })}
                className="mt-3 w-full text-[12px] font-medium text-[#1c1c1c]/50"
              />
            </section>
          )}
        </div>

          <div className={explorers ? "relative min-h-[26rem]" : "relative min-h-[16rem] lg:min-h-0"}>
          <section className="absolute inset-0 flex flex-col overflow-hidden rounded-[22px] bg-white p-4 shadow-[0_8px_30px_rgba(10,10,10,0.06)]">
            <div className="flex shrink-0 items-center justify-between gap-3">
              <h2 className="text-[15px] font-semibold tracking-[-0.03em]">Audiences</h2>
              <button
                type="button"
                onClick={() => {
                  const id = crypto.randomUUID();
                  patchDraft({
                    audiences: [
                      {
                        id,
                        name: "",
                        age: "",
                        city: "",
                        role: "",
                        pain: "",
                        solves: "",
                        neglected: true,
                        ...blankAudienceProfile(),
                      },
                      ...draft.audiences,
                    ],
                  });
                  setFaceFor(id);
                }}
                className="text-[12px] font-semibold text-[#1c1c1c]/45 hover:text-[#1c1c1c]"
              >
                Add customer
              </button>
            </div>
            {draft.audiences.length ? (
              <div className="mt-3 flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {draft.audiences.map((person) => (
                  <AudienceCard
                    key={person.id}
                    person={person}
                    faceOpen={faceFor === person.id}
                    expanded={profileId === person.id && !profileMinimized}
                    onFaceOpen={(open) => setFaceFor(open ? person.id : null)}
                    onExpand={() => {
                      setProfileId(person.id);
                      setProfileMinimized(false);
                    }}
                    onChange={(patch) =>
                      patchDraft({
                        audiences: draft.audiences.map((entry) =>
                          entry.id === person.id ? { ...entry, ...patch } : entry,
                        ),
                      })
                    }
                    onRemove={() => {
                      if (faceFor === person.id) setFaceFor(null);
                      if (profileId === person.id) {
                        setProfileId(null);
                        setProfileMinimized(false);
                      }
                      patchDraft({
                        audiences: draft.audiences.filter((entry) => entry.id !== person.id),
                      });
                    }}
                  />
                ))}
              </div>
            ) : (
              <p className="mt-3 text-[13px] font-medium text-[#1c1c1c]/50">Add a customer and fill in the card.</p>
            )}
          </section>
          </div>
      </div>

      <SeriesGuides />

      <section className="mt-8">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-[1.25rem] font-semibold tracking-[-0.04em]">
            {nano ? NANO_SERIES.name : explorers ? EXPLORERS_SERIES.name : "Series"}
          </h2>
          <button
            type="button"
            onClick={addEpisode}
            className="rounded-full bg-[#1c1c1c] px-3 py-1 text-[12px] font-semibold text-white hover:bg-[#1c1c1c]/80"
          >
            + Add episode
          </button>
        </div>
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {rows.map((row) => (
            <li key={row.id} className="group relative">
              <button
                type="button"
                onClick={() => {
                  if (window.confirm(`Delete ${row.label}?`)) removeEpisode(row.id);
                }}
                aria-label={`Delete ${row.label}`}
                className="absolute top-2 right-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[15px] leading-none font-medium text-[#1c1c1c]/60 opacity-0 shadow-sm transition-opacity group-hover:opacity-100 hover:text-[#1c1c1c] focus-visible:opacity-100"
              >
                ×
              </button>
              <button
                type="button"
                onClick={() => onOpen(row.id)}
                className="block w-full overflow-hidden rounded-[16px] bg-white text-left shadow-[0_8px_30px_rgba(10,10,10,0.06)]"
              >
                <span className="relative block aspect-[4/5] overflow-hidden bg-[#f7f7f7]">
                  {row.cover || (!explorers && productImage) ? (
                    <img
                      src={row.cover || productImage}
                      alt=""
                      className={
                        row.cover
                          ? "h-full w-full object-cover object-center"
                          : "h-full w-full object-contain p-3"
                      }
                    />
                  ) : null}
                </span>
                <span className="block px-3 py-2.5">
                  <span className="block text-[11px] font-medium tracking-[0.08em] text-[#1c1c1c]/40 uppercase">
                    {row.number}
                  </span>
                  <span className="mt-0.5 block truncate text-[14px] font-semibold tracking-[-0.03em]">{row.label}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
      {profile ? (
        <AudienceSidePanel
          person={profile}
          minimized={profileMinimized}
          onChange={(patch) =>
            patchDraft({
              audiences: draft.audiences.map((entry) =>
                entry.id === profile.id ? { ...entry, ...patch } : entry,
              ),
            })
          }
          onMinimize={() => setProfileMinimized(true)}
          onRestore={() => setProfileMinimized(false)}
          onClose={() => {
            setProfileId(null);
            setProfileMinimized(false);
          }}
        />
      ) : null}
      {pieces}
    </div>
  );
}
const PIN_TILT = [
  { rotate: -4.4, shift: -6, pin: 8 },
  { rotate: 3.2, shift: 5, pin: -7 },
  { rotate: -1.8, shift: 3, pin: 5 },
  { rotate: 4.6, shift: -4, pin: -8 },
  { rotate: -3.6, shift: 6, pin: 4 },
  { rotate: 2.4, shift: -7, pin: 9 },
  { rotate: -2.8, shift: 4, pin: -6 },
  { rotate: 4.1, shift: -3, pin: 7 },
  { rotate: -3.8, shift: 7, pin: -8 },
  { rotate: 1.6, shift: -5, pin: 5 },
];

function EpisodeStrings({
  items,
  onOpen,
  seriesName,
  seriesLine,
}: {
  items: { id: string; label: string; preview: string | null; marked: boolean }[];
  onOpen: (id: string) => void;
  seriesName?: string | null;
  seriesLine?: string | null;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      {seriesName ? (
        <div className="shrink-0 px-5 pt-5">
          <p
            className="text-[2.45rem] leading-none tracking-[-0.03em]"
            style={{ fontFamily: '"DM Serif Display", Georgia, serif' }}
          >
            {seriesName}
          </p>
          {seriesLine ? (
            <p className="mt-1.5 text-[12px] leading-none font-medium tracking-[-0.02em] text-current/50">
              {seriesLine}
            </p>
          ) : null}
        </div>
      ) : null}
      <div className={`grid min-h-0 flex-1 grid-cols-5 grid-rows-2 gap-x-3 gap-y-1 px-4 pb-3 ${seriesName ? "pt-3" : "pt-5"}`}>
      {items.map((item, index) => {
        const number = String(index + 1).padStart(2, "0");
        const tilt = PIN_TILT[index] ?? PIN_TILT[0];
        return (
          <button
            key={item.id}
            type="button"
            aria-label={`Open ${item.label}`}
            onClick={(event) => {
              event.stopPropagation();
              onOpen(item.id);
            }}
            className="flex h-full min-h-0 flex-col text-center"
          >
            <span
              className="relative w-full"
              style={{ transform: `rotate(${tilt.rotate}deg) translateX(${tilt.shift}px)` }}
            >
              <span
                aria-hidden
                className="absolute top-0 z-10 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_1px_1px_rgba(0,0,0,0.18),0_3px_6px_rgba(40,30,20,0.18)]"
                style={{ left: `calc(50% + ${tilt.pin}px)` }}
              />
              <span className="block aspect-[4/5] w-full overflow-hidden bg-[#efece6] shadow-[0_10px_18px_rgba(40,30,20,0.14)]">
                {item.preview ? (
                  <img src={item.preview} alt="" className="h-full w-full object-cover" />
                ) : null}
              </span>
            </span>
            <span className="shrink-0 px-0.5 pt-1.5 pb-0.5">
              <span className="block text-[10px] font-semibold tracking-[0.16em] text-current/45">{number}</span>
              <span className="mt-1 block text-[17px] leading-[1.15] font-semibold tracking-[-0.03em]">
                {item.label}
              </span>
            </span>
          </button>
        );
      })}
      </div>
    </div>
  );
}

function NanoPuffPick({
  name = "Women's Nano Puff® Jacket",
  model = "84218",
  year = "Fall 2025",
  price = "€200",
  image = "/images/moodboard/nano-puff-84218.png",
}: {
  name?: string;
  model?: string;
  year?: string;
  price?: string;
  image?: string;
}) {
  return (
    <div className="pointer-events-none flex h-full min-h-0 flex-col px-4 pt-1 pb-4">
      {image ? (
        <img src={image} alt={name} className="mx-auto min-h-0 w-[88%] flex-1 object-contain" />
      ) : (
        <div className="min-h-[140px] flex-1" />
      )}
      <div className="mt-3 shrink-0">
        <p className="line-clamp-3 text-[15px] leading-[1.15] font-semibold tracking-[-0.04em]">{name}</p>
        {model || year ? (
          <p className="mt-1.5 text-[11px] font-medium tracking-[-0.02em] opacity-50">
            {[model ? `Model ${model}` : "", year].filter(Boolean).join(" · ")}
          </p>
        ) : null}
        {price ? (
          <p className="mt-2 text-[2rem] leading-none font-semibold tracking-[-0.05em]">{price}</p>
        ) : null}
      </div>
    </div>
  );
}

function BoardZone({
  id,
  label,
  text,
  textPlaceholder,
  onText,
  compact = false,
  bare = false,
  story = false,
  index = 1,
  preview = null,
  accent,
  tools = true,
  active: _active,
  empty,
  onActivate,
  onOpen,
  marked = false,
  onAddNote,
  onAddImages,
  className = "",
  children,
}: {
  id: string;
  label: string;
  text?: string;
  textPlaceholder?: string;
  onText?: (value: string) => void;
  compact?: boolean;
  bare?: boolean;
  story?: boolean;
  index?: number;
  preview?: string | null;
  accent?: string;
  tools?: boolean;
  active: boolean;
  empty: boolean;
  onActivate: () => void;
  onOpen?: () => void;
  marked?: boolean;
  onAddNote: () => void;
  onAddImages: (files: File[]) => void;
  className?: string;
  children: React.ReactNode;
}) {
  const [over, setOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      onClick={(event) => {
        event.stopPropagation();
        onActivate();
      }}
      onDragEnter={(event) => {
        event.preventDefault();
        setOver(true);
      }}
      onDragOver={(event) => {
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        event.stopPropagation();
        setOver(false);
        onAddImages([...event.dataTransfer.files]);
      }}
      className={`relative flex min-h-0 flex-1 flex-col ${
        over && !bare ? "bg-[#3f6fd6]/10" : ""
      } ${className}`}
    >
      <div className={`flex items-center ${!tools && !bare ? "px-4 pt-4" : "px-3 pt-2.5"} ${bare ? "justify-start gap-1" : "justify-between gap-2"} ${story ? "hidden" : ""}`}>
        <span
          data-sheet-drag={!tools && !bare ? "" : undefined}
          className={`min-w-0 truncate font-medium tracking-[-0.03em] text-current/75 ${
            !tools && !bare
              ? "cursor-grab text-[11px] font-semibold tracking-[0.18em] text-current/40 uppercase select-none active:cursor-grabbing"
              : compact
                ? "text-[10px] font-semibold tracking-[0.08em] text-current/45 uppercase"
                : "text-[14px]"
          }`}
        >
          {label}
        </span>
        {bare ? (
          <button
            type="button"
            aria-label={`Open ${label}`}
            onClick={(event) => {
              event.stopPropagation();
              onOpen?.();
            }}
            className="relative flex h-4 w-4 items-center justify-center text-[13px] leading-none text-current/45 hover:text-current"
          >
            +
            {marked ? (
              <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-current" />
            ) : null}
          </button>
        ) : null}
        {tools && !bare ? (
          <span className="flex items-center gap-1">
            <IconButton label={`Add image to ${label}`} onClick={() => inputRef.current?.click()}>
              <ImageIcon />
            </IconButton>
            <IconButton label={`Add note to ${label}`} onClick={onAddNote}>
              +
            </IconButton>
          </span>
        ) : null}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(event) => {
          const files = [...(event.target.files ?? [])];
          event.target.value = "";
          onAddImages(files);
        }}
      />
      {onText ? (
        <textarea
          value={text}
          onChange={(event) => onText(event.target.value)}
          placeholder={textPlaceholder}
          onClick={(event) => event.stopPropagation()}
          className="mx-3 mt-2 h-16 resize-none bg-transparent text-[14px] leading-relaxed font-medium tracking-[-0.03em] text-inherit outline-none placeholder:text-current/30"
        />
      ) : null}
      <div data-zone={id} className="relative min-h-0 flex-1">
        {story && empty ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              aria-label={`Open ${label}`}
              onClick={(event) => {
                event.stopPropagation();
                onOpen?.();
              }}
              className="group flex items-start gap-1 text-current"
            >
              {preview ? (
                <span className="block h-[4.75rem] w-[4.75rem] overflow-hidden rounded-2xl bg-black/5">
                  <img src={preview} alt="" className="h-full w-full object-cover" />
                </span>
              ) : (
                <span
                  className="text-[4.75rem] leading-none"
                  style={{
                    fontFamily: '"DM Serif Display", Georgia, serif',
                    color: accent,
                    opacity: marked ? 1 : 0.72,
                  }}
                >
                  {String(index).padStart(2, "0")}
                </span>
              )}
              <span className="relative mt-1 flex h-[18px] w-[18px] items-center justify-center rounded-full border border-current/20 text-[13px] leading-none text-current/40 group-hover:border-current/50 group-hover:text-current">
                +
                {marked ? (
                  <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-current" />
                ) : null}
              </span>
            </button>
          </div>
        ) : null}
        {empty && !bare && !story ? (
          <p className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 text-center text-[12px] font-medium tracking-[-0.03em] text-current/30">
            Drop images here
          </p>
        ) : null}
        {children}
      </div>
    </div>
  );
}

function BoardPiece({
  item,
  url,
  selected,
  pixels = false,
  zoom,
  toWorld,
  onSelect,
  onChange,
  onDelete,
}: {
  item: BoardItem;
  url?: string;
  selected: boolean;
  pixels?: boolean;
  zoom: number;
  toWorld: (clientX: number, clientY: number) => { x: number; y: number };
  onSelect: () => void;
  onChange: (next: ItemPatch) => void;
  onDelete: () => void;
}) {
  const [drag, setDrag] = useState<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    width: number;
    height: number;
  } | null>(null);

  function beginDrag(event: React.PointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("textarea, button")) {
      onSelect();
      return;
    }
    const parent = event.currentTarget.parentElement;
    if (!parent) return;
    event.stopPropagation();
    onSelect();
    const rect = parent.getBoundingClientRect();
    event.currentTarget.setPointerCapture(event.pointerId);
    setDrag({
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: item.x,
      originY: item.y,
      width: rect.width,
      height: rect.height,
    });
  }

  function moveDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (!drag || event.pointerId !== drag.pointerId) return;
    if (pixels) {
      onChange({
        x: drag.originX + (event.clientX - drag.startX) / zoom,
        y: drag.originY + (event.clientY - drag.startY) / zoom,
      });
      return;
    }
    const dx = ((event.clientX - drag.startX) / drag.width) * 100;
    const dy = ((event.clientY - drag.startY) / drag.height) * 100;
    onChange({
      x: clamp(drag.originX + dx, 0, 78),
      y: clamp(drag.originY + dy, 0, 72),
    });
  }

  function endDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (!drag) return;
    setDrag(null);
    const nextZone = zoneFromPoint(event.clientX, event.clientY, event.currentTarget);
    if (!nextZone) {
      if (pixels) return;
      const point = toWorld(event.clientX, event.clientY);
      onChange({
        zone: "canvas",
        x: point.x,
        y: point.y,
        ...(item.kind === "image" ? { w: 280 } : item.kind === "sticker" ? { w: 150 } : {}),
      });
      return;
    }
    if (nextZone === item.zone) return;
    const zone = document.querySelector(`[data-zone="${nextZone}"]`);
    if (!zone) return;
    const rect = zone.getBoundingClientRect();
    onChange({
      zone: nextZone,
      x: clamp(((event.clientX - rect.left) / rect.width) * 100 - 12, 0, 70),
      y: clamp(((event.clientY - rect.top) / rect.height) * 100 - 10, 0, 70),
      ...(item.kind === "image" ? { w: 42 } : item.kind === "sticker" ? { w: 36 } : {}),
    });
  }

  const unit = pixels ? "px" : "%";
  const frame = selected ? "ring-2 ring-[#3f6fd6]" : "";

  if (item.kind === "image") {
    return (
      <div
        data-piece
        className={`pointer-events-auto absolute z-10 cursor-grab ${frame}`}
        style={{ left: `${item.x}${unit}`, top: `${item.y}${unit}`, width: `${item.w}${unit}` }}
        onPointerDown={beginDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onClick={(event) => event.stopPropagation()}
      >
        {url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={url}
            alt=""
            draggable={false}
            className="pointer-events-none block w-full select-none"
          />
        ) : (
          <div className="aspect-[4/3] bg-white/10" />
        )}
        {selected ? (
          <>
            <DeleteButton onDelete={onDelete} />
            <ResizeHandle
              onResize={(delta) => {
                if (pixels) {
                  onChange({ w: clamp(item.w + delta / zoom, 80, 900) });
                  return;
                }
                const parent = document.querySelector(`[data-zone="${item.zone}"]`);
                const width = parent?.getBoundingClientRect().width ?? 1;
                onChange({ w: clamp(item.w + (delta / width) * 100, 16, 96) });
              }}
            />
          </>
        ) : null}
      </div>
    );
  }

  if (item.kind === "sticker") {
    const asset = baseAsset(item.asset);
    return (
      <div
        data-piece
        className={`pointer-events-auto absolute z-10 cursor-grab ${frame}`}
        style={{ left: `${item.x}${unit}`, top: `${item.y}${unit}`, width: `${item.w}${unit}` }}
        onPointerDown={beginDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onClick={(event) => event.stopPropagation()}
      >
        {asset ? (
          <div
            className="pointer-events-none aspect-square w-full"
            dangerouslySetInnerHTML={{ __html: asset.svg }}
          />
        ) : null}
        {selected ? (
          <>
            <DeleteButton onDelete={onDelete} />
            <ResizeHandle
              onResize={(delta) => {
                if (pixels) {
                  onChange({ w: clamp(item.w + delta / zoom, 48, 480) });
                  return;
                }
                const parent = document.querySelector(`[data-zone="${item.zone}"]`);
                const width = parent?.getBoundingClientRect().width ?? 1;
                onChange({ w: clamp(item.w + (delta / width) * 100, 12, 90) });
              }}
            />
          </>
        ) : null}
      </div>
    );
  }

  if (item.kind === "swatch") {
    return (
      <div
        data-piece
        className={`pointer-events-auto absolute z-10 h-14 w-14 cursor-grab shadow-[0_10px_24px_rgba(0,0,0,0.35)] ${frame}`}
        style={{ left: `${item.x}${unit}`, top: `${item.y}${unit}`, background: item.color }}
        onPointerDown={beginDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onClick={(event) => event.stopPropagation()}
      >
        {selected ? <DeleteButton onDelete={onDelete} light /> : null}
      </div>
    );
  }

  if (item.kind === "text") {
    const face = fontFamily(item.font);
    return (
      <div
        data-piece
        className={`pointer-events-auto absolute z-10 w-[13rem] cursor-grab rounded-xl bg-white px-3 py-2 shadow-[0_10px_24px_rgba(0,0,0,0.35)] ${frame}`}
        style={{ left: `${item.x}${unit}`, top: `${item.y}${unit}`, fontFamily: face }}
        onPointerDown={beginDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onClick={(event) => event.stopPropagation()}
      >
        {selected ? <DeleteButton onDelete={onDelete} light /> : null}
        <textarea
          value={item.text}
          onChange={(event) => onChange({ text: event.target.value })}
          placeholder="Type"
          onPointerDown={(event) => {
            event.stopPropagation();
            onSelect();
          }}
          style={{ fontFamily: face }}
          className="min-h-[2.2rem] w-full resize-none bg-transparent text-[28px] leading-[1.05] text-[#1a1a1a] outline-none placeholder:text-[#1a1a1a]/30"
        />
      </div>
    );
  }

  const fill = noteFill(item.color);

  return (
    <div
      data-piece
      className={`pointer-events-auto absolute z-10 w-[7.75rem] cursor-grab shadow-[0_10px_24px_rgba(0,0,0,0.35)] ${frame}`}
      style={{
        left: `${item.x}${unit}`,
        top: `${item.y}${unit}`,
        background: fill,
        color: readableOn(fill),
      }}
      onPointerDown={beginDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onClick={(event) => event.stopPropagation()}
    >
      {selected ? <DeleteButton onDelete={onDelete} /> : null}
      <textarea
        value={item.text}
        onChange={(event) => onChange({ text: event.target.value })}
        placeholder="Note"
        onPointerDown={(event) => {
          event.stopPropagation();
          onSelect();
        }}
        className="h-[4.5rem] w-full resize-none bg-transparent px-2 py-1.5 text-[12px] leading-snug font-medium tracking-[-0.03em] text-inherit outline-none placeholder:text-current/40"
      />
    </div>
  );
}

function ResizeHandle({ onResize }: { onResize: (deltaX: number) => void }) {
  const start = useRef<{ x: number; pointerId: number } | null>(null);

  return (
    <button
      type="button"
      aria-label="Resize"
      className="absolute right-0 bottom-0 h-3.5 w-3.5 cursor-nwse-resize bg-white"
      onPointerDown={(event) => {
        event.stopPropagation();
        event.currentTarget.setPointerCapture(event.pointerId);
        start.current = { x: event.clientX, pointerId: event.pointerId };
      }}
      onPointerMove={(event) => {
        if (!start.current || event.pointerId !== start.current.pointerId) return;
        onResize(event.clientX - start.current.x);
        start.current.x = event.clientX;
      }}
      onPointerUp={() => {
        start.current = null;
      }}
    />
  );
}

function DeleteButton({
  onDelete,
  light = false,
}: {
  onDelete: () => void;
  light?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        onDelete();
      }}
      aria-label="Delete"
      className={`absolute -top-2 -right-2 z-20 flex h-5 w-5 items-center justify-center rounded-full text-[13px] leading-none ${
        light ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      ×
    </button>
  );
}

function IconButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      className="flex h-6 w-6 items-center justify-center rounded-full border border-current/15 text-[14px] leading-none text-current/60 transition-colors hover:border-current/40 hover:text-current"
    >
      {children}
    </button>
  );
}

function ImageIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
      <rect x="1.5" y="3" width="13" height="10" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="5.2" cy="6.2" r="1" fill="currentColor" />
      <path d="M2.2 11.2 5.6 8.2l2.2 1.8 2-1.6 3.8 3" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function scoreName(title: string, query: string) {
  const name = normalizeName(title);
  const q = normalizeName(query);
  if (!q) return 0;
  if (name === q) return 4;
  if (name.startsWith(q)) return 3;
  if (name.includes(q)) return 2;
  const words = q.split(" ").filter(Boolean);
  return words.every((word) => name.includes(word)) ? 1 : 0;
}

function normalizeName(value: string) {
  return value
    .toLowerCase()
    .replace(/®/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function sheetTitle(sheet: BoardSheet, projectName: string, builtin: boolean) {
  if (sheet.product?.name) return sheet.product.name;
  if (builtin) return "Women's Nano Puff® Jacket";
  return projectName;
}

function lineUpSheets(sheets: BoardSheet[]) {
  if (sheets.length <= 1) return sheets;
  const ordered = [...sheets].sort((a, b) => a.x - b.x || a.y - b.y);
  const originX = ordered[0].x;
  const originY = ordered[0].y;
  return ordered.map((sheet, index) => ({
    ...sheet,
    x: originX + index * SHEET_STEP,
    y: originY,
  }));
}

function downloadWord(filename: string, title: string, body: string) {
  const content = noteHtml(body) || "<p></p>";
  const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><style>body{font-family:Georgia,serif;font-size:16px;line-height:1.5}ul,ol{padding-left:1.2em}</style></head><body><h1>${escapeHtml(title)}</h1>${content}</body></html>`;
  const blob = new Blob([html], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function downloadFile(url: string, filename: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

const NOTE_TAGS = new Set(["B", "STRONG", "I", "EM", "U", "UL", "OL", "LI", "P", "BR", "DIV", "SPAN"]);

function sanitizeNote(html: string) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const walk = (node: Node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) return;
      if (child.nodeType !== Node.ELEMENT_NODE) {
        child.remove();
        return;
      }
      const el = child as HTMLElement;
      if (!NOTE_TAGS.has(el.tagName)) {
        const parent = el.parentNode;
        while (el.firstChild) parent?.insertBefore(el.firstChild, el);
        el.remove();
        if (parent) walk(parent);
        return;
      }
      [...el.attributes].forEach((attr) => el.removeAttribute(attr.name));
      walk(el);
    });
  };
  walk(doc.body);
  return doc.body.innerHTML;
}

function noteHtml(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/<[a-z][\s\S]*>/i.test(trimmed)) return sanitizeNote(trimmed);
  return trimmed
    .split(/\n{2,}/)
    .map((paragraph) => `<p>${escapeHtml(paragraph).replace(/\n/g, "<br>")}</p>`)
    .join("");
}

function NoteFile({
  name,
  text,
  onChange,
  onDownload,
}: {
  name: string;
  text: string;
  onChange: (value: string) => void;
  onDownload: () => void;
}) {
  const editorRef = useRef<HTMLDivElement>(null);
  const textRef = useRef(text);
  const [open, setOpen] = useState(false);
  const [empty, setEmpty] = useState(!text.trim());
  const [marks, setMarks] = useState({ bold: false, italic: false, list: false });
  textRef.current = text;

  useEffect(() => {
    if (!open) return;
    const node = editorRef.current;
    if (!node) return;
    node.innerHTML = noteHtml(textRef.current);
    setEmpty(!node.innerText.replace(/\u00a0/g, " ").trim());
    node.focus();
    const range = document.createRange();
    range.selectNodeContents(node);
    range.collapse(false);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const readMarks = () => {
      const node = editorRef.current;
      const selection = window.getSelection();
      if (!node || !selection || !node.contains(selection.anchorNode)) return;
      setMarks({
        bold: document.queryCommandState("bold"),
        italic: document.queryCommandState("italic"),
        list: document.queryCommandState("insertUnorderedList"),
      });
    };
    document.addEventListener("selectionchange", readMarks);
    return () => document.removeEventListener("selectionchange", readMarks);
  }, [open]);

  function commit() {
    const node = editorRef.current;
    if (!node) return;
    const plain = node.innerText.replace(/\u00a0/g, " ").trim();
    setEmpty(!plain);
    onChange(plain ? sanitizeNote(node.innerHTML) : "");
  }

  function format(command: "bold" | "italic" | "insertUnorderedList") {
    editorRef.current?.focus();
    document.execCommand(command);
    commit();
  }

  return (
    <div className="rounded-[16px] bg-white p-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#f5f5f5] text-[#1c1c1c]">
            <NoteIcon />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[14px] font-semibold tracking-[-0.03em]">{name}</span>
            <span className="block text-[12px] font-medium text-[#1c1c1c]/45">Note</span>
          </span>
        </button>
        <button
          type="button"
          onClick={onDownload}
          className="shrink-0 rounded-full bg-[#1c1c1c] px-3 py-1.5 text-[12px] font-semibold text-white"
        >
          Download
        </button>
      </div>
      {open ? (
        <div className="mt-3 overflow-hidden rounded-xl bg-[#f5f5f5]">
          <div className="flex gap-1 border-b border-black/5 px-2 py-1.5">
            <FormatButton label="Bold" pressed={marks.bold} onClick={() => format("bold")}>
              <span className="font-bold">B</span>
            </FormatButton>
            <FormatButton label="Italic" pressed={marks.italic} onClick={() => format("italic")}>
              <span className="italic">I</span>
            </FormatButton>
            <FormatButton label="List" pressed={marks.list} onClick={() => format("insertUnorderedList")}>
              <ListIcon />
            </FormatButton>
          </div>
          <div className="relative">
            {empty ? (
              <span className="pointer-events-none absolute top-3 left-3 text-[15px] text-[#1c1c1c]/30">
                Write the {name.toLowerCase()}.
              </span>
            ) : null}
            <div
              ref={editorRef}
              role="textbox"
              aria-label={name}
              aria-multiline="true"
              contentEditable
              suppressContentEditableWarning
              onInput={commit}
              className="min-h-44 px-3 py-3 text-[15px] leading-relaxed font-normal text-[#1c1c1c] outline-none [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-2 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function FormatButton({
  label,
  pressed,
  onClick,
  children,
}: {
  label: string;
  pressed: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className={`flex h-7 w-7 items-center justify-center rounded-lg text-[13px] ${pressed ? "bg-white text-[#1c1c1c]" : "text-[#1c1c1c]/70 hover:bg-white/70"}`}
    >
      {children}
    </button>
  );
}

function ListIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
      <circle cx="3" cy="4.2" r="1" fill="currentColor" />
      <circle cx="3" cy="8" r="1" fill="currentColor" />
      <circle cx="3" cy="11.8" r="1" fill="currentColor" />
      <path d="M6 4.2h7M6 8h7M6 11.8h7" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function EpisodeWindow({
  title,
  brief,
  urls,
  minimized,
  onMinimize,
  onRestore,
  onIdea,
  onScript,
  onReel,
  onClose,
}: {
  title: string;
  brief: EpisodeBrief;
  urls: Record<string, string>;
  minimized: boolean;
  onMinimize: () => void;
  onRestore: () => void;
  onIdea: (idea: string) => void;
  onScript: (script: string) => void;
  onReel: (file: File) => void;
  onClose: () => void;
}) {
  const reelRef = useRef<HTMLInputElement>(null);
  const [armed, setArmed] = useState(false);
  const reelUrl = brief.reelId ? urls[brief.reelId] : "";
  useParkedTab(minimized ? "episode" : null, title, onRestore, onClose);

  useEffect(() => {
    if (minimized) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const arm = window.setTimeout(() => setArmed(true), 200);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(arm);
    };
  }, [minimized, onClose]);

  if (minimized) return null;

  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-5">
      <button
        type="button"
        aria-label="Close series"
        className="absolute inset-0 bg-[#0a0a0a]/55"
        onClick={() => {
          if (armed) onClose();
        }}
      />
      <article
        role="dialog"
        aria-modal="true"
        aria-labelledby="episode-window-title"
        className="relative flex max-h-[min(760px,calc(100vh-2.5rem))] w-full max-w-[560px] flex-col overflow-hidden rounded-[22px] bg-[#f5f5f5] text-[#1c1c1c] shadow-[0_28px_80px_rgba(0,0,0,0.4)]"
      >
        <header className="flex items-center justify-between gap-4 px-6 pt-5 pb-3">
          <h2 id="episode-window-title" className="text-[22px] leading-none font-semibold tracking-[-0.04em]">
            {title}
          </h2>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onMinimize}
              aria-label="Minimise"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#1c1c1c]/55 hover:bg-black/5"
            >
              <MinimiseIcon />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[18px] text-[#1c1c1c]/55 hover:bg-black/5"
            >
              ×
            </button>
          </div>
        </header>
        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-6 pb-6">
          <NoteFile
            name="Idea"
            text={brief.idea ?? ""}
            onChange={onIdea}
            onDownload={() => downloadWord(`${title} - Idea.doc`, "Idea", brief.idea ?? "")}
          />
          <NoteFile
            name="Script"
            text={brief.script}
            onChange={onScript}
            onDownload={() => downloadWord(`${title} - Script.doc`, "Script", brief.script)}
          />
          <div className="rounded-[16px] bg-white p-3">
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => reelRef.current?.click()}
                className="relative block aspect-[9/16] w-[92px] shrink-0 overflow-hidden rounded-[12px] bg-[#111] text-white"
              >
                {reelUrl ? (
                  <video src={reelUrl} className="h-full w-full object-cover" muted playsInline />
                ) : (
                  <span className="flex h-full flex-col items-center justify-center px-2 text-center text-[11px] font-medium text-white/70">
                    Upload reel
                  </span>
                )}
              </button>
              <div className="min-w-0 flex-1 pt-1">
                <p className="text-[14px] font-semibold tracking-[-0.03em]">Content</p>
                <p className="mt-0.5 truncate text-[12px] font-medium text-[#1c1c1c]/45">
                  {brief.reelName || "Reel · 9:16"}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => reelRef.current?.click()}
                    className="rounded-full bg-[#f5f5f5] px-3 py-1.5 text-[12px] font-semibold text-[#1c1c1c]"
                  >
                    {reelUrl ? "Replace" : "Upload"}
                  </button>
                  <button
                    type="button"
                    disabled={!reelUrl}
                    onClick={() => reelUrl && downloadFile(reelUrl, brief.reelName || `${title} - Content.mp4`)}
                    className="rounded-full bg-[#1c1c1c] px-3 py-1.5 text-[12px] font-semibold text-white disabled:opacity-30"
                  >
                    Download
                  </button>
                </div>
              </div>
            </div>
            <input
              ref={reelRef}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                if (file) onReel(file);
              }}
            />
          </div>
        </div>
      </article>
    </div>,
    document.body,
  );
}

function zoneBelongsToSheet(sheetId: string, zone: string) {
  if (zone === "canvas") return false;
  if (sheetId === "primary") return !zone.includes(":");
  return zone.startsWith(`${sheetId}:`);
}

function bareZone(zone: string) {
  const split = zone.indexOf(":");
  return split === -1 ? zone : zone.slice(split + 1);
}

function zoneLabel(zone: string) {
  const id = bareZone(zone);
  if (id === "canvas") return "the board";
  if (id === "product") return "Product Pick";
  if (id === "price") return "Price & Audience";
  const number = episodeNumber(id);
  return number ? `Episode ${number}` : "the board";
}

function episodeNumber(id: string) {
  const match = /^episode-(\d+)$/.exec(id);
  return match ? Number(match[1]) : 0;
}

function episodeTitle(zone: string, slug: string) {
  const number = episodeNumber(bareZone(zone));
  if (!number) return zoneLabel(zone);
  const index = number - 1;
  const label = `Episode ${number}`;
  if (slug === "patagonia" && !zone.includes(":")) return NANO_SERIES.episodes[index] ?? label;
  if (slug === "explorers" && !zone.includes(":")) {
    return EXPLORERS_SERIES.episodes[index]?.title ?? label;
  }
  return label;
}

function episodeSeed(slug: string, zone: string) {
  if (slug !== "explorers" || zone.includes(":")) return null;
  const number = episodeNumber(bareZone(zone));
  if (!number) return null;
  return EXPLORERS_SERIES.episodes[number - 1] ?? null;
}

function selectedTextFont(board: BoardState, selectedId: string | null) {
  const selected = board.items.find((item) => item.id === selectedId);
  return selected?.kind === "text" ? selected.font : null;
}

function MoodboardTools({
  open,
  placeLabel,
  selectedFont,
  onToggle,
  onAddNote,
  theme,
  onPaint,
  onResetTheme,
  onPickFont,
  media,
  mediaUrls,
  canDelete,
  onUploadMedia,
  onPlaceMedia,
  onDeleteMedia,
  onDeleteSelected,
  onPlaceBase,
  dock = false,
}: {
  open: ToolPanel | null;
  placeLabel: string;
  selectedFont: TextFont | null;
  onToggle: (panel: ToolPanel) => void;
  onAddNote: (color: NoteColor) => void;
  theme: BoardTheme;
  onPaint: (role: PaintRole, color: string) => void;
  onResetTheme: () => void;
  onPickFont: (font: TextFont) => void;
  media: MediaAsset[];
  mediaUrls: Record<string, string>;
  canDelete: boolean;
  onUploadMedia: (kind: MediaKind) => void;
  onPlaceMedia: (asset: MediaAsset) => void;
  onDeleteMedia: (id: string) => void;
  onDeleteSelected: () => void;
  onPlaceBase: (assetId: string) => void;
  dock?: boolean;
}) {
  const [custom, setCustom] = useState("#3666cc");
  const [paint, setPaint] = useState<PaintRole>("accent");
  const [folder, setFolder] = useState<MediaKind>("photo");
  const [baseGroup, setBaseGroup] = useState<BaseGroup>("elements");
  const tools: { id: ToolPanel; label: string; icon: React.ReactNode }[] = [
    { id: "notes", label: "Notes", icon: <NoteIcon /> },
    { id: "colors", label: "Colors", icon: <ColorIcon /> },
    { id: "fonts", label: "Fonts", icon: <FontIcon /> },
    { id: "media", label: "Media", icon: <FolderIcon /> },
    { id: "base", label: "Base", icon: <ShapesIcon /> },
  ];
  const stored = media.filter((asset) => asset.kind === folder);
  const rail = dock ? tools.slice(0, 4) : tools;
  const foot = dock ? tools.slice(4) : [];
  const renderTool = (tool: (typeof tools)[number]) => {
    const active = open === tool.id;
    return (
      <button
        key={tool.id}
        type="button"
        aria-expanded={active}
        aria-label={tool.label}
        onClick={() => onToggle(tool.id)}
        className={`group relative flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
          dock
            ? active
              ? "bg-white text-[#1c1c1c]"
              : "text-white/70 hover:bg-white/10"
            : active
              ? "bg-[#141414] text-white"
              : "text-[#1a1a1a]/70 hover:bg-black/5"
        }`}
      >
        {tool.icon}
        <IconName>{tool.label}</IconName>
      </button>
    );
  };

  return (
    <div
      className={
        dock
          ? "relative flex h-full w-full flex-col items-center"
          : "absolute top-24 left-4 z-30 flex items-start text-[#1a1a1a]"
      }
      onPointerDown={(event) => event.stopPropagation()}
      onWheel={(event) => event.stopPropagation()}
    >
      <div
        className={
          dock
            ? "flex w-full flex-1 flex-col items-center gap-1"
            : "relative z-40 flex flex-col gap-1 rounded-2xl bg-white p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.35)]"
        }
      >
        {rail.map(renderTool)}
        {foot.length ? <div className="mt-auto flex flex-col items-center gap-1 pb-1">{foot.map(renderTool)}</div> : null}
      </div>

      <div
        className={
          dock
            ? `absolute top-0 left-full z-50 ml-3 ${open ? "block" : "hidden"}`
            : `overflow-hidden transition-[width,opacity] duration-200 ${
                open === "media" || open === "base"
                  ? "ml-2 w-72 opacity-100"
                  : open
                    ? "ml-2 w-60 opacity-100"
                    : "w-0 opacity-0"
              }`
        }
      >
        <div
          className={`max-h-[70vh] overflow-y-auto rounded-2xl bg-white p-3 shadow-[0_16px_40px_rgba(0,0,0,0.35)] ${
            open === "media" || open === "base" ? "w-72" : "w-60"
          }`}
        >
          {open === "notes" ? (
            <div>
              <p className="text-[13px] font-semibold tracking-[-0.03em]">Notes</p>
              <p className="mt-1 text-[12px] leading-snug tracking-[-0.02em] text-[#1a1a1a]/55">
                Places a sticky note on {placeLabel}.
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {NOTE_COLORS.map((note) => (
                  <button
                    key={note.color}
                    type="button"
                    onClick={() => onAddNote(note.color)}
                    className="rounded-xl px-3 py-3 text-left text-[13px] font-medium tracking-[-0.03em]"
                    style={{ background: note.color, color: readableOn(note.color) }}
                  >
                    {note.name}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
          {open === "colors" ? (
            <div>
              <p className="text-[13px] font-semibold tracking-[-0.03em]">Colors</p>
              <p className="mt-1 text-[12px] leading-snug tracking-[-0.02em] text-[#1a1a1a]/55">
                Recolors the paper, accent, and type on every product.
              </p>
              <div className="mt-3 grid grid-cols-3 gap-1 rounded-full bg-black/5 p-1">
                {(
                  [
                    ["paper", "Paper"],
                    ["accent", "Accent"],
                    ["ink", "Ink"],
                  ] as const
                ).map(([role, label]) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setPaint(role)}
                    className={`rounded-full px-1 py-1 text-[11px] font-medium tracking-[-0.02em] ${
                      paint === role ? "bg-white text-[#1a1a1a] shadow-sm" : "text-[#1a1a1a]/55"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-4 gap-1.5">
                {SWATCHES.map((color) => {
                  const active =
                    (paint === "paper" ? theme.paper : paint === "ink" ? theme.ink : theme.accent)
                      .toLowerCase() === color.toLowerCase();
                  return (
                    <button
                      key={color}
                      type="button"
                      aria-label={`Use ${color} for ${paint}`}
                      aria-pressed={active}
                      onClick={() => onPaint(paint, color)}
                      className={`h-8 rounded-md border ${active ? "border-[#141414] ring-2 ring-[#141414]" : "border-black/10"}`}
                      style={{ background: color }}
                    />
                  );
                })}
              </div>
              <label className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-black/10 px-2.5 py-2 text-[12px] font-medium tracking-[-0.02em] text-[#1a1a1a]/70">
                Custom
                <input
                  type="color"
                  value={custom}
                  aria-label="Custom color"
                  onChange={(event) => {
                    setCustom(event.target.value);
                    onPaint(paint, event.target.value);
                  }}
                  className="h-6 w-6 cursor-pointer border-0 bg-transparent p-0"
                />
              </label>
              <button
                type="button"
                onClick={onResetTheme}
                className="mt-3 text-[12px] font-medium tracking-[-0.02em] text-[#1a1a1a]/55 underline-offset-2 hover:underline"
              >
                Reset the design
              </button>
            </div>
          ) : null}
          {open === "fonts" ? (
            <div>
              <p className="text-[13px] font-semibold tracking-[-0.03em]">Fonts</p>
              <p className="mt-1 text-[12px] leading-snug tracking-[-0.02em] text-[#1a1a1a]/55">
                {selectedFont
                  ? "Changes the selected line."
                  : `Places type on ${placeLabel}.`}
              </p>
              <div className="mt-2 flex flex-col">
                {FONTS.map((font) => {
                  const active = selectedFont === font.id;
                  return (
                    <button
                      key={font.id}
                      type="button"
                      onClick={() => onPickFont(font.id)}
                      style={{ fontFamily: font.family }}
                      className={`rounded-lg px-2 py-1.5 text-left text-[20px] leading-none text-[#1a1a1a] ${
                        active ? "bg-black/8" : "hover:bg-black/5"
                      }`}
                    >
                      {font.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
          {open === "media" ? (
            <div>
              <p className="text-[13px] font-semibold tracking-[-0.03em]">Media</p>
              <p className="mt-1 text-[12px] leading-snug tracking-[-0.02em] text-[#1a1a1a]/55">
                Upload here, then click a file to place it on {placeLabel}. Photos come first.
              </p>
              <div className="mt-3 grid grid-cols-2 gap-1 rounded-full bg-black/5 p-1">
                {(["photo", "brand"] as const).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => setFolder(kind)}
                    className={`rounded-full px-2 py-1 text-[12px] font-medium tracking-[-0.02em] ${
                      folder === kind ? "bg-white text-[#1a1a1a] shadow-sm" : "text-[#1a1a1a]/55"
                    }`}
                  >
                    {kind === "photo" ? "Photos" : "Brand"}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onUploadMedia(folder)}
                className="mt-3 inline-flex rounded-full bg-[#141414] px-3 py-1.5 text-[13px] font-medium tracking-[-0.03em] text-white"
              >
                {folder === "photo" ? "Upload photos" : "Upload brand"}
              </button>
              {stored.length === 0 ? (
                <p className="mt-4 text-[12px] leading-snug tracking-[-0.02em] text-[#1a1a1a]/40">
                  {folder === "photo" ? "No photos yet." : "No brand files yet."}
                </p>
              ) : (
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {stored.map((asset) => (
                    <div key={asset.id} className="min-w-0">
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => onPlaceMedia(asset)}
                          className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-[#f3f1ec]"
                          aria-label={`Place ${asset.name}`}
                        >
                          {mediaUrls[asset.id] ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={mediaUrls[asset.id]}
                              alt=""
                              className="h-full w-full object-contain"
                            />
                          ) : null}
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${asset.name}`}
                          onClick={() => onDeleteMedia(asset.id)}
                          className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#141414] text-[12px] leading-none text-white"
                        >
                          ×
                        </button>
                      </div>
                      <p className="mt-1 truncate text-[11px] font-medium tracking-[-0.02em] text-[#1a1a1a]/70">
                        {asset.name}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              <button
                type="button"
                disabled={!canDelete}
                onClick={onDeleteSelected}
                className={`mt-4 inline-flex rounded-full border px-3 py-1.5 text-[13px] font-medium tracking-[-0.03em] ${
                  canDelete
                    ? "border-[#c4553a]/30 text-[#c4553a] hover:bg-[#c4553a]/10"
                    : "cursor-default border-black/10 text-[#1a1a1a]/30"
                }`}
              >
                Delete selected
              </button>
            </div>
          ) : null}
          {open === "base" ? (
            <div>
              <p className="text-[13px] font-semibold tracking-[-0.03em]">Base</p>
              <p className="mt-1 text-[12px] leading-snug tracking-[-0.02em] text-[#1a1a1a]/55">
                Free shapes, figures, and stickers. Click one to place it on {placeLabel}.
              </p>
              <div className="mt-3 grid grid-cols-3 gap-1 rounded-full bg-black/5 p-1">
                {BASE_GROUPS.map((group) => (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setBaseGroup(group)}
                    className={`rounded-full px-1 py-1 text-[11px] font-medium tracking-[-0.02em] capitalize ${
                      baseGroup === group ? "bg-white text-[#1a1a1a] shadow-sm" : "text-[#1a1a1a]/55"
                    }`}
                  >
                    {group}
                  </button>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-4 gap-1.5">
                {BASE_LIBRARY.filter((asset) => asset.group === baseGroup).map((asset) => (
                  <button
                    key={asset.id}
                    type="button"
                    aria-label={`Place ${asset.name}`}
                    title={asset.name}
                    onClick={() => onPlaceBase(asset.id)}
                    className="flex aspect-square items-center justify-center rounded-lg bg-[#f3f1ec] p-1.5 hover:bg-[#ebe6dc]"
                  >
                    <span
                      className="pointer-events-none block h-full w-full"
                      dangerouslySetInnerHTML={{ __html: asset.svg }}
                    />
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function NoteIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
      <path
        d="M3.2 2.4h7.2l2.4 2.4v8.8H3.2V2.4Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M10.2 2.6V5h2.4" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M5.2 8h5.6M5.2 10.4h3.6" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function IconName({ children }: { children: React.ReactNode }) {
  return (
    <span className="pointer-events-none absolute top-1/2 left-[calc(100%+10px)] z-50 -translate-y-1/2 rounded-full bg-white px-2.5 py-1 text-[12px] font-medium tracking-[-0.02em] whitespace-nowrap text-[#1c1c1c] opacity-0 shadow-[0_8px_20px_rgba(0,0,0,0.18)] transition-opacity group-hover:opacity-100">
      {children}
    </span>
  );
}

function ShapesIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
      <circle cx="5" cy="5.5" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <rect x="8.2" y="2.4" width="5" height="5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M3.2 13.4 6.4 8.2h5.2l3.2 5.2H3.2Z" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
      <path
        d="M1.8 4.4h4.1l1.2 1.3H14.2v6.6H1.8V4.4Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FontIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
      <path
        d="M3.2 12.8 7.3 2.8h1.4l4.1 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M4.8 9.4h6.4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function ColorIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
      <circle cx="5" cy="5.2" r="2.1" fill="currentColor" />
      <circle cx="10.8" cy="5.6" r="1.7" fill="currentColor" opacity="0.55" />
      <circle cx="7.4" cy="10.6" r="2" fill="currentColor" opacity="0.78" />
    </svg>
  );
}

function zoneFromPoint(x: number, y: number, ignore: HTMLElement) {
  const hits = document.elementsFromPoint(x, y);
  for (const hit of hits) {
    if (ignore.contains(hit)) continue;
    const zone = (hit as HTMLElement).closest?.("[data-zone]");
    if (zone instanceof HTMLElement && zone.dataset.zone) return zone.dataset.zone;
  }
  return null;
}
