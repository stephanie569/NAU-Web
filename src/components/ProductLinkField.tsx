"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "nau-moodboard-product-links";

type DroppedLink = {
  id: string;
  url: string;
};

function readLinks(): DroppedLink[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as DroppedLink[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((entry) => typeof entry?.id === "string" && typeof entry?.url === "string");
  } catch {
    return [];
  }
}

function linkFromText(value: string) {
  const text = value.trim();
  if (!/^https?:\/\//i.test(text)) return null;
  return text;
}

export function ProductLinkField() {
  const [value, setValue] = useState("");
  const [links, setLinks] = useState<DroppedLink[]>([]);
  const [note, setNote] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLinks(readLinks());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
  }, [links, ready]);

  function addLink(raw: string) {
    const url = linkFromText(raw);
    if (!url) {
      setNote("That isn’t a link. Don’t panic, just paste the actual URL.");
      return;
    }
    setLinks((current) => {
      if (current.some((entry) => entry.url === url)) return current;
      return [{ id: crypto.randomUUID(), url }, ...current];
    });
    setValue("");
    setNote("");
  }

  return (
    <div className="w-full text-left">
      <p className="max-w-[22rem] text-[1.25rem] leading-snug font-medium tracking-[-0.03em] text-[#1c1c1c] sm:max-w-[26rem] sm:text-[1.4rem]">
        Drop a product link.
        <br />
        Don’t panic. It’s only ten videos of you that the world will look at.
      </p>
      <form
        className="mt-5 text-left"
        onSubmit={(event) => {
          event.preventDefault();
          addLink(value);
        }}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          const text = event.dataTransfer.getData("text/uri-list") || event.dataTransfer.getData("text/plain");
          addLink(text);
        }}
      >
        <label className="flex h-16 items-center gap-3 rounded-[22px] bg-white px-5 shadow-[0_8px_30px_rgba(10,10,10,0.06)]">
          <span className="sr-only">Product link</span>
          <input
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              if (note) setNote("");
            }}
            onPaste={(event) => {
              const text = event.clipboardData.getData("text");
              if (!linkFromText(text)) return;
              event.preventDefault();
              addLink(text);
            }}
            placeholder="Drop a product link"
            aria-label="Drop a product link"
            className="min-w-0 flex-1 bg-transparent text-[16px] font-medium tracking-[-0.03em] text-[#1c1c1c] outline-none placeholder:text-[#1c1c1c]/35"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-[#1c1c1c] px-4 py-2 text-[13px] font-semibold tracking-[-0.03em] text-white"
          >
            Add
          </button>
        </label>
      </form>
      {note ? <p className="mt-2 text-left text-[12px] font-medium text-[#1c1c1c]/50">{note}</p> : null}
      {links.length ? (
        <ul className="mt-3 flex flex-col gap-2">
          {links.map((link) => (
            <li key={link.id} className="flex items-center gap-3 rounded-xl bg-white px-3 py-2 shadow-[0_8px_30px_rgba(10,10,10,0.06)]">
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="min-w-0 flex-1 truncate text-[13px] font-medium tracking-[-0.03em] hover:opacity-70"
              >
                {link.url}
              </a>
              <button
                type="button"
                onClick={() => setLinks((current) => current.filter((entry) => entry.id !== link.id))}
                className="shrink-0 text-[12px] font-semibold text-[#1c1c1c]/45 hover:text-[#1c1c1c]"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
