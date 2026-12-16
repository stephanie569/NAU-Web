export const BASE_GROUPS = ["elements", "figures", "stickers"] as const;

export type BaseGroup = (typeof BASE_GROUPS)[number];

export type BaseAsset = {
  id: string;
  name: string;
  group: BaseGroup;
  svg: string;
};

function mark(body: string) {
  return `<svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

export const BASE_LIBRARY: BaseAsset[] = [
  {
    id: "circle",
    name: "Circle",
    group: "elements",
    svg: mark(`<circle cx="40" cy="40" r="28" fill="#3f6fd6"/>`),
  },
  {
    id: "ring",
    name: "Ring",
    group: "elements",
    svg: mark(`<circle cx="40" cy="40" r="24" fill="none" stroke="#1a1a1a" stroke-width="8"/>`),
  },
  {
    id: "squircle",
    name: "Squircle",
    group: "elements",
    svg: mark(`<rect x="12" y="12" width="56" height="56" rx="18" fill="#f3e38a"/>`),
  },
  {
    id: "triangle",
    name: "Triangle",
    group: "elements",
    svg: mark(`<polygon points="40,10 70,68 10,68" fill="#c4553a"/>`),
  },
  {
    id: "diamond",
    name: "Diamond",
    group: "elements",
    svg: mark(`<polygon points="40,8 72,40 40,72 8,40" fill="#6d92e4"/>`),
  },
  {
    id: "star",
    name: "Star",
    group: "elements",
    svg: mark(
      `<polygon points="40,8 48.9,28.2 70.6,30.2 53.4,44.8 58.5,66 40,55.2 21.5,66 26.6,44.8 9.4,30.2 31.1,28.2" fill="#e7b15a"/>`,
    ),
  },
  {
    id: "blob",
    name: "Blob",
    group: "elements",
    svg: mark(
      `<path d="M24 16c-12 6-16 24-8 38 8 14 30 18 44 8 16-12 14-34-2-44C46 10 34 11 24 16Z" fill="#6f8f72"/>`,
    ),
  },
  {
    id: "arch",
    name: "Arch",
    group: "elements",
    svg: mark(`<path d="M16 68V36C16 20 26 10 40 10s24 10 24 26v32H16Z" fill="#1a1a1a"/>`),
  },
  {
    id: "burst",
    name: "Burst",
    group: "elements",
    svg: mark(
      `<polygon points="40,6 46,24 64,14 54,32 74,40 54,48 64,66 46,56 40,74 34,56 16,66 26,48 6,40 26,32 16,14 34,24" fill="#c9dbff" stroke="#3f6fd6" stroke-width="2" stroke-linejoin="round"/>`,
    ),
  },
  {
    id: "arrow",
    name: "Arrow",
    group: "elements",
    svg: mark(
      `<path d="M14 36h34l-8-10 6-5 20 19-20 19-6-5 8-10H14V36Z" fill="#1a1a1a"/>`,
    ),
  },
  {
    id: "smile",
    name: "Smile",
    group: "figures",
    svg: mark(
      `<circle cx="40" cy="40" r="28" fill="#f7f4ee" stroke="#1a1a1a" stroke-width="3"/><circle cx="30" cy="34" r="3" fill="#1a1a1a"/><circle cx="50" cy="34" r="3" fill="#1a1a1a"/><path d="M28 46c3 8 21 8 24 0" fill="none" stroke="#1a1a1a" stroke-width="3" stroke-linecap="round"/>`,
    ),
  },
  {
    id: "person",
    name: "Person",
    group: "figures",
    svg: mark(
      `<circle cx="40" cy="22" r="10" fill="#3f6fd6"/><path d="M18 68c2-20 10-28 22-28s20 8 22 28" fill="#1a1a1a"/>`,
    ),
  },
  {
    id: "eye",
    name: "Eye",
    group: "figures",
    svg: mark(
      `<path d="M8 40c8-14 18-20 32-20s24 6 32 20c-8 14-18 20-32 20S16 54 8 40Z" fill="#f7f4ee" stroke="#1a1a1a" stroke-width="3"/><circle cx="40" cy="40" r="10" fill="#3f6fd6"/><circle cx="40" cy="40" r="4" fill="#1a1a1a"/>`,
    ),
  },
  {
    id: "heart",
    name: "Heart",
    group: "figures",
    svg: mark(
      `<path d="M40 66C18 50 10 38 10 28c0-8 6-14 14-14 6 0 11 3 16 10 5-7 10-10 16-10 8 0 14 6 14 14 0 10-8 22-30 38Z" fill="#c4553a"/>`,
    ),
  },
  {
    id: "flower",
    name: "Flower",
    group: "figures",
    svg: mark(
      `<circle cx="40" cy="18" r="10" fill="#e8a598"/><circle cx="58" cy="32" r="10" fill="#e8a598"/><circle cx="52" cy="54" r="10" fill="#e8a598"/><circle cx="28" cy="54" r="10" fill="#e8a598"/><circle cx="22" cy="32" r="10" fill="#e8a598"/><circle cx="40" cy="38" r="9" fill="#e7b15a"/>`,
    ),
  },
  {
    id: "sun",
    name: "Sun",
    group: "figures",
    svg: mark(
      `<g stroke="#e7b15a" stroke-width="4" stroke-linecap="round"><path d="M40 8v10M40 62v10M8 40h10M62 40h10M16 16l7 7M57 57l7 7M16 64l7-7M57 23l7-7"/></g><circle cx="40" cy="40" r="14" fill="#f3e38a" stroke="#e7b15a" stroke-width="3"/>`,
    ),
  },
  {
    id: "leaf",
    name: "Leaf",
    group: "figures",
    svg: mark(
      `<path d="M18 62C18 30 36 12 66 14 64 48 46 66 18 62Z" fill="#6f8f72"/><path d="M24 56C36 44 48 32 60 22" fill="none" stroke="#f7f4ee" stroke-width="3" stroke-linecap="round"/>`,
    ),
  },
  {
    id: "spark",
    name: "Spark",
    group: "figures",
    svg: mark(
      `<path d="M40 6c2 16 8 22 24 24-16 2-22 8-24 24-2-16-8-22-24-24 16-2 22-8 24-24Z" fill="#f3e38a"/>`,
    ),
  },
  {
    id: "moon",
    name: "Moon",
    group: "figures",
    svg: mark(
      `<path d="M48 12a28 28 0 1 0 18 46 22 22 0 1 1-18-46Z" fill="#c9dbff"/>`,
    ),
  },
  {
    id: "hand",
    name: "Hand",
    group: "figures",
    svg: mark(
      `<path d="M30 36V18a5 5 0 0 1 10 0v16M40 32V14a5 5 0 0 1 10 0v22M50 34V20a5 5 0 0 1 10 0v24c0 16-10 26-26 26-12 0-20-8-20-18V38a5 5 0 0 1 10 0v8" fill="#f7f4ee" stroke="#1a1a1a" stroke-width="3" stroke-linejoin="round"/>`,
    ),
  },
  {
    id: "yes",
    name: "Yes",
    group: "stickers",
    svg: mark(
      `<circle cx="40" cy="40" r="30" fill="#fff"/><circle cx="40" cy="40" r="26" fill="#6f8f72"/><text x="40" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="16" font-weight="700" fill="#fff">YES</text>`,
    ),
  },
  {
    id: "wow",
    name: "Wow",
    group: "stickers",
    svg: mark(
      `<polygon points="40,4 48,22 66,10 56,28 76,36 56,46 68,64 48,54 40,76 32,54 12,64 24,46 4,36 24,28 14,10 32,22" fill="#f3e38a" stroke="#1a1a1a" stroke-width="2" stroke-linejoin="round"/><text x="40" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="700" fill="#1a1a1a">WOW</text>`,
    ),
  },
  {
    id: "tape",
    name: "Tape",
    group: "stickers",
    svg: mark(
      `<g transform="rotate(-8 40 40)"><rect x="6" y="28" width="68" height="24" rx="2" fill="#f3e38a" stroke="#1a1a1a" stroke-width="2"/><path d="M6 34h68M6 46h68" stroke="#e7b15a" stroke-width="2"/></g>`,
    ),
  },
  {
    id: "tag",
    name: "Tag",
    group: "stickers",
    svg: mark(
      `<path d="M10 18h32l26 26-22 22L10 40V18Z" fill="#c9dbff" stroke="#1a1a1a" stroke-width="3" stroke-linejoin="round"/><circle cx="28" cy="32" r="4" fill="#fff" stroke="#1a1a1a" stroke-width="2"/>`,
    ),
  },
  {
    id: "pin",
    name: "Pin",
    group: "stickers",
    svg: mark(
      `<path d="M40 72C40 72 16 48 16 32a24 24 0 0 1 48 0c0 16-24 40-24 40Z" fill="#c4553a" stroke="#fff" stroke-width="4"/><circle cx="40" cy="32" r="8" fill="#fff"/>`,
    ),
  },
  {
    id: "seal",
    name: "Seal",
    group: "stickers",
    svg: mark(
      `<circle cx="40" cy="40" r="30" fill="#1a1a1a"/><circle cx="40" cy="40" r="24" fill="none" stroke="#f3e38a" stroke-width="2"/><path d="M28 41l8 8 16-18" fill="none" stroke="#f3e38a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
    ),
  },
  {
    id: "heart-sticker",
    name: "Heart sticker",
    group: "stickers",
    svg: mark(
      `<path d="M40 68C16 52 8 40 8 28 8 18 16 12 26 12c7 0 12 4 14 10 2-6 7-10 14-10 10 0 18 6 18 16 0 12-8 24-32 40Z" fill="#fff"/><path d="M40 62C20 48 14 38 14 28c0-7 5-12 12-12 5 0 9 3 12 8 3-5 7-8 12-8 7 0 12 5 12 12 0 10-6 20-22 34Z" fill="#e8a598"/>`,
    ),
  },
  {
    id: "star-sticker",
    name: "Star sticker",
    group: "stickers",
    svg: mark(
      `<polygon points="40,6 49,26 72,28 54,44 60,66 40,54 20,66 26,44 8,28 31,26" fill="#fff" stroke="#1a1a1a" stroke-width="3" stroke-linejoin="round"/><polygon points="40,16 46,30 62,31 50,42 54,57 40,49 26,57 30,42 18,31 34,30" fill="#e7b15a"/>`,
    ),
  },
  {
    id: "note-sticker",
    name: "Note",
    group: "stickers",
    svg: mark(
      `<rect x="14" y="12" width="52" height="56" rx="8" fill="#fff" stroke="#1a1a1a" stroke-width="3"/><path d="M14 28h52" stroke="#1a1a1a" stroke-width="3"/><text x="40" y="50" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#3f6fd6">NOTE</text>`,
    ),
  },
  {
    id: "go",
    name: "Go",
    group: "stickers",
    svg: mark(
      `<rect x="8" y="22" width="64" height="36" rx="18" fill="#3f6fd6"/><text x="34" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="16" font-weight="700" fill="#fff">GO</text><path d="M48 34l10 6-10 6V34Z" fill="#fff"/>`,
    ),
  },
];

const ids = new Set(BASE_LIBRARY.map((asset) => asset.id));

export function isBaseId(value: unknown): value is string {
  return typeof value === "string" && ids.has(value);
}

export function baseAsset(id: string) {
  return BASE_LIBRARY.find((asset) => asset.id === id);
}
