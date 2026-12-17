"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Hair = "bob" | "bun" | "curls" | "waves" | "bangs";

type Persona = {
  id: string;
  name: string;
  age: number;
  city: string;
  role: string;
  line: string;
  reasons: string[];
  tags: string[];
  x: string;
  y: string;
  size: number;
  rotate: number;
  bubble: string;
  skin: string;
  hair: string;
  jacket: string;
  style: Hair;
  pain?: string;
  solves?: string;
  habits?: string[];
  traits?: string[];
  neglected?: boolean;
  work?: string;
  friends?: string;
  elseDoes?: string;
  income?: string;
  dreams?: string;
  geography?: string;
  portrait?: string;
  watches?: string;
  references?: { title: string; place: string; kind: string; url: string; image: string }[];
};

const PERSONAS: Persona[] = [
  {
    id: "mira",
    name: "Mira Kovacs",
    age: 25,
    city: "Sofia",
    role: "Weekend climber",
    line: "Trains indoors all week, then drives to the rocks when the forecast turns.",
    reasons: [
      "Stuffs into a harness pocket between pitches.",
      "Still warm when the rock is wet.",
      "Slim enough to sit under a shell.",
    ],
    tags: ["Climbing", "Wet rock", "Packs small"],
    x: "4%",
    y: "16%",
    size: 64,
    rotate: -8,
    bubble: "#c9dbff",
    skin: "#f0c7a8",
    hair: "#2a2420",
    jacket: "#5c6b80",
    style: "bob",
  },
  {
    id: "lena",
    name: "Lena Berg",
    age: 27,
    city: "Innsbruck",
    role: "Mountain guide",
    line: "Wears one layer from the hut path through a cold belay.",
    reasons: [
      "Takes a season of abrasion on the rock.",
      "Warmth without bulk while she is working.",
      "The Fair Trade factory is part of the buy.",
    ],
    tags: ["Guiding", "All season", "Durable"],
    x: "62%",
    y: "12%",
    size: 50,
    rotate: 7,
    bubble: "#f3e38a",
    skin: "#f6d7c3",
    hair: "#c47a3a",
    jacket: "#5c6b80",
    style: "bun",
  },
  {
    id: "ayo",
    name: "Ayo Adeyemi",
    age: 24,
    city: "London",
    role: "Commuter and trail cyclist",
    line: "One jacket for a wet ride to work and a Saturday ridge.",
    reasons: [
      "Shrugs off light rain on the way in.",
      "Plain enough to wear through the city.",
      "Replaces a fleece and a light shell.",
    ],
    tags: ["City", "Cycling", "One layer"],
    x: "30%",
    y: "42%",
    size: 74,
    rotate: -3,
    bubble: "#f0c7bc",
    skin: "#8d5524",
    hair: "#1a120e",
    jacket: "#3f4c63",
    style: "curls",
  },
  {
    id: "noor",
    name: "Noor El-Sayed",
    age: 26,
    city: "Barcelona",
    role: "Light traveler",
    line: "Packs for shoulder-season trips and leaves the second coat at home.",
    reasons: [
      "Stuffs into its own pocket in a carry-on.",
      "Recycled shell and insulation.",
      "Warm on a dawn ferry and a windy ridge.",
    ],
    tags: ["Travel", "Recycled", "Shoulder season"],
    x: "68%",
    y: "54%",
    size: 46,
    rotate: 11,
    bubble: "#d7e3d4",
    skin: "#e0a878",
    hair: "#1c1614",
    jacket: "#6f8f72",
    style: "waves",
  },
  {
    id: "hana",
    name: "Hana Sato",
    age: 23,
    city: "Grenoble",
    role: "New to alpine days",
    line: "Owns few layers and wants the one she can keep through school and winters.",
    reasons: [
      "€200 is the piece she keeps for years.",
      "Easy to move in on a first long day.",
      "Warm while she is still learning to layer.",
    ],
    tags: ["First kit", "Student", "Keeps it"],
    x: "6%",
    y: "66%",
    size: 56,
    rotate: -6,
    bubble: "#e7d7f2",
    skin: "#f3d5c4",
    hair: "#241c1a",
    jacket: "#5c6b80",
    style: "bangs",
  },
];

export type AudiencePerson = {
  id: string;
  name: string;
  age: number;
  city: string;
  role: string;
  line: string;
  reasons: string[];
  tags: string[];
};

const LOOKS = PERSONAS.map(({ x, y, size, rotate, bubble, skin, hair, jacket, style }) => ({
  x,
  y,
  size,
  rotate,
  bubble,
  skin,
  hair,
  jacket,
  style,
}));

const PORTRAITS: Record<string, string> = {
  "mira kovacs": "/images/moodboard/personas/mira-kovacs.jpg?v=3",
  "lena berg": "/images/moodboard/personas/lena-berg.jpg?v=1",
  "ayo adeyemi": "/images/moodboard/personas/ayo-adeyemi.jpg?v=1",
};

/** Prefer a stored portrait, then a known photo, then a unique generated face. */
export function portraitFor(
  name: string,
  options?: { portrait?: string; id?: string },
) {
  if (options?.portrait) return options.portrait;
  const known = PORTRAITS[name.trim().toLowerCase()];
  if (known) return known;
  const seed = encodeURIComponent((options?.id || name).trim().toLowerCase() || "persona");
  return `https://api.dicebear.com/9.x/notionists/png?seed=${seed}&size=256`;
}

const LIFE: Record<
  string,
  Pick<Persona, "work" | "friends" | "elseDoes" | "income" | "dreams" | "geography">
> = {
  "ayo adeyemi": {
    geography:
      "Lives in London, United Kingdom. Weekdays stay inside the city. Weekends she leaves town when she can, for a ridge or a short trail within a few hours.",
    work: "Account coordinator at a small studio in Hackney. Four days in the office, one at home.",
    friends: "Three friends from university, still in house shares. One rides with her on Sundays. They send each other things they would actually wear.",
    elseDoes: "Rides to work, climbs indoors on Thursdays, and gets to a crag on Saturday when the forecast holds.",
    income: "About £34,000 a year before tax. Rent is the big bill. Anything over £200 has to replace something she already owns.",
    dreams: "A room of her own, and one trip a year where the kit she already has is enough.",
  },
  "mira kovacs": {
    geography:
      "Lives in Sofia, Bulgaria. Works in the city through the week. On good weekends she drives to nearby rocks or further into the mountains with friends from the gym.",
    work: "Junior designer at a small studio in Sofia. The gym is on the way home.",
    friends: "The regulars from her climbing gym. They share a car to the rocks and split petrol.",
    elseDoes: "Boulders after work. Drives out for the weekend when the forecast turns.",
    income: "About €1,500 a month after tax. A shell at alpine prices is close to a month of rent.",
    dreams: "A season in the mountains without borrowing anyone’s jacket.",
  },
  "lena berg": {
    geography:
      "Based in Innsbruck, Austria. Most of her work sits in the Alps. She moves between valleys and mountain towns more than between big cities.",
    work: "Freelance mountain guide in Innsbruck. Summers on rock, winters on ski days.",
    friends: "Other guides, and a few clients who book her again. They share huts more than group chats.",
    elseDoes: "Guides, skis, and mends her own kit instead of replacing it.",
    income: "About €38,000 in a full year, most of it between June and September.",
    dreams: "A booked summer of courses, and a winter that is not only work.",
  },
};

function lifeFor(name: string) {
  return LIFE[name.trim().toLowerCase()];
}

export function AudienceDialog({
  person,
  scope,
  onClose,
}: {
  person: {
    id?: string;
    name: string;
    age?: number;
    city: string;
    role: string;
    line?: string;
    reasons?: string[];
    tags?: string[];
    pain?: string;
    solves?: string;
    habits?: string[];
    traits?: string[];
    neglected?: boolean;
    work?: string;
    friends?: string;
    elseDoes?: string;
    income?: string;
    dreams?: string;
    geography?: string;
    portrait?: string;
    watches?: string;
    references?: { title: string; place: string; kind: string; url: string; image: string }[];
  };
  scope: string;
  onClose: () => void;
}) {
  const known = PERSONAS.find((entry) => entry.name === person.name);
  const life = lifeFor(person.name);
  const base: Persona = known ?? {
    ...LOOKS[0],
    id: person.id ?? person.name,
    name: person.name,
    age: person.age ?? 25,
    city: person.city,
    role: person.role,
    line: person.line ?? "",
    reasons: person.reasons ?? [],
    tags: person.tags ?? [],
  };
  const persona: Persona = {
    ...base,
    ...person,
    id: person.id ?? base.id,
    age: person.age ?? base.age,
    line: person.line || base.line,
    reasons: person.reasons?.length ? person.reasons : base.reasons,
    tags: person.tags?.length ? person.tags : base.tags,
    pain: person.pain || base.pain,
    solves: person.solves || base.solves,
    habits: person.habits?.length ? person.habits : base.habits,
    traits: person.traits?.length ? person.traits : base.traits,
    neglected: person.neglected ?? base.neglected,
    work: person.work || life?.work,
    friends: person.friends || life?.friends,
    elseDoes: person.elseDoes || life?.elseDoes,
    income: person.income || life?.income,
    dreams: person.dreams || life?.dreams,
    geography: person.geography || life?.geography,
    portrait: person.portrait || base.portrait,
    watches: person.watches || base.watches,
    references: person.references?.length ? person.references : base.references,
  };
  return <PersonaCard persona={persona} scope={scope} onClose={onClose} />;
}

export function NanoPuffAudience({
  people,
  scope = "board",
}: {
  people?: AudiencePerson[];
  scope?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const source = people ?? PERSONAS;
  const shown = source.map((person, index) => ({
    ...LOOKS[index % LOOKS.length],
    ...person,
  }));
  const open = shown.find((persona) => persona.id === openId) ?? null;

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col">
      <p className="shrink-0 px-3 pt-1 text-[12.5px] leading-snug font-medium tracking-[-0.03em] opacity-80">
        Women who love time in nature, and find the price hard to justify.
      </p>
      <ul className="mt-1.5 flex min-h-0 flex-1 flex-col justify-center gap-0.5 px-1.5 pb-2">
        {shown.map((persona) => (
          <li key={persona.id} className="min-w-0">
            <button
              type="button"
              aria-label={`${persona.name}, ${persona.role}`}
              onClick={(event) => {
                event.stopPropagation();
                setOpenId(persona.id);
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-1.5 py-1 text-left hover:bg-black/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f6fd6]"
            >
              <span className="block h-9 w-9 shrink-0 overflow-hidden rounded-full shadow-[0_4px_10px_rgba(26,26,26,0.14)] ring-2 ring-white">
                <Portrait persona={persona} suffix={`${scope}-bubble`} />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[13px] leading-tight font-semibold tracking-[-0.03em]">
                  {persona.name}
                </span>
                <span className="mt-0.5 block truncate text-[11px] leading-tight font-medium tracking-[-0.02em] opacity-55">
                  {persona.role}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open ? (
        <PersonaCard persona={open} scope={scope} onClose={() => setOpenId(null)} />
      ) : null}
    </div>
  );
}

function PersonaCard({
  persona,
  scope,
  onClose,
}: {
  persona: Persona;
  scope: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-5">
      <button
        type="button"
        aria-label="Close profile"
        className="absolute inset-0 bg-[#0a0a0a]/55"
        onClick={onClose}
      />
      <article
        role="dialog"
        aria-modal="true"
        aria-labelledby={`persona-${persona.id}`}
        className="relative max-h-[min(860px,calc(100vh-2.5rem))] w-full max-w-[860px] overflow-y-auto rounded-[22px] bg-[#f5f5f5] p-6 text-[#1c1c1c] shadow-[0_28px_80px_rgba(0,0,0,0.4)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full text-[18px] text-[#1a1a1a]/55 hover:bg-black/5"
        >
          ×
        </button>
        <div className="flex items-center gap-4 pr-8">
          <span
            className="block h-[92px] w-[92px] shrink-0 overflow-hidden rounded-full ring-2 ring-white shadow-[0_10px_24px_rgba(26,26,26,0.14)]"
            style={{ background: persona.bubble }}
          >
            <Portrait persona={persona} suffix={`${scope}-card`} />
          </span>
          <div>
            <h2
              id={`persona-${persona.id}`}
              className="text-[26px] leading-none font-semibold tracking-[-0.04em]"
            >
              {persona.name}
            </h2>
            <p className="mt-2 text-[13px] font-medium tracking-[-0.02em] text-[#1a1a1a]/55">
              {persona.age} · {persona.city}
            </p>
            <p className="mt-1 text-[15px] font-medium tracking-[-0.03em]">
              {persona.role}
            </p>
          </div>
        </div>
        {persona.neglected ? (
          <p className="mt-5 text-[12px] font-semibold tracking-[0.12em] text-[#1c1c1c] uppercase">
            Neglected. This is the audience to target.
          </p>
        ) : null}
        <p className="mt-3 text-[16px] leading-snug font-medium tracking-[-0.03em]">
          {persona.line}
        </p>
        {persona.geography ? <ProfileBlock label="Geography" text={persona.geography} /> : null}
        {persona.pain ? <ProfileBlock label="Pain" text={persona.pain} /> : null}
        {persona.solves ? <ProfileBlock label="The problem this solves" text={persona.solves} /> : null}
        {persona.habits?.length ? <ProfileList label="Buying habits" items={persona.habits} /> : null}
        {persona.traits?.length ? <ProfileList label="Characteristics" items={persona.traits} /> : null}
        {persona.work ? <ProfileBlock label="Where she works" text={persona.work} /> : null}
        {persona.friends ? <ProfileBlock label="Her friends" text={persona.friends} /> : null}
        {persona.elseDoes ? <ProfileBlock label="What else she does" text={persona.elseDoes} /> : null}
        {persona.income ? <ProfileBlock label="What she earns" text={persona.income} /> : null}
        {persona.dreams ? <ProfileBlock label="What she wants" text={persona.dreams} /> : null}
        {persona.watches ? <ProfileBlock label="Where she watches" text={persona.watches} /> : null}
        {persona.references?.length ? (
          <div className="mt-5">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#1c1c1c]/40 uppercase">Reference</p>
            <div className="mt-2 grid grid-cols-3 gap-2.5">
              {persona.references.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="overflow-hidden rounded-[16px] bg-white shadow-[0_8px_30px_rgba(10,10,10,0.06)]"
                >
                  <img src={item.image} alt="" className="aspect-[9/16] w-full object-cover" />
                  <span className="block px-2.5 py-2">
                    <span className="block text-[10px] font-semibold tracking-[0.1em] text-[#1c1c1c]/40 uppercase">
                      {item.place}
                    </span>
                    <span className="mt-1 block text-[13px] leading-snug font-semibold tracking-[-0.03em]">{item.title}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        ) : null}
        {persona.reasons.length ? (
          <ul className="mt-4 space-y-1.5">
            {persona.reasons.map((reason) => (
              <li
                key={reason}
                className="text-[14px] leading-snug font-medium tracking-[-0.02em] text-[#1a1a1a]/75"
              >
                {reason}
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-5 flex flex-wrap gap-2">
          {persona.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#1a1a1a]/60 uppercase"
            >
              {tag}
            </span>
          ))}
        </div>
      </article>
    </div>,
    document.body,
  );
}

function ProfileBlock({ label, text }: { label: string; text: string }) {
  return (
    <div className="mt-4">
      <p className="text-[11px] font-semibold tracking-[0.12em] text-[#1a1a1a]/40 uppercase">{label}</p>
      <p className="mt-1 text-[14px] leading-snug font-medium tracking-[-0.02em]">{text}</p>
    </div>
  );
}

function ProfileList({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="mt-4">
      <p className="text-[11px] font-semibold tracking-[0.12em] text-[#1a1a1a]/40 uppercase">{label}</p>
      <ul className="mt-1 space-y-1">
        {items.map((item) => (
          <li key={item} className="text-[14px] leading-snug font-medium tracking-[-0.02em] text-[#1a1a1a]/80">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Portrait({ persona, suffix }: { persona: Persona; suffix: string }) {
  const photo = portraitFor(persona.name, {
    portrait: persona.portrait,
    id: persona.id || `${persona.name}-${suffix}`,
  });
  return (
    <img
      src={photo}
      alt=""
      className="h-full w-full object-cover object-center"
    />
  );
}
