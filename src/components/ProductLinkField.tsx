"use client";

import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "nau-moodboard-product-links";

type SavedEntry = {
  id: string;
  kind: "link" | "prompt";
  text: string;
};

type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
};

function readEntries(): SavedEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<SavedEntry & { url?: string }>;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((entry) => {
        if (typeof entry?.id !== "string") return null;
        if (entry.kind === "link" || entry.kind === "prompt") {
          if (typeof entry.text !== "string" || !entry.text.trim()) return null;
          return { id: entry.id, kind: entry.kind, text: entry.text.trim() };
        }
        if (typeof entry.url === "string" && entry.url.trim()) {
          return { id: entry.id, kind: "link" as const, text: entry.url.trim() };
        }
        return null;
      })
      .filter((entry): entry is SavedEntry => Boolean(entry));
  } catch {
    return [];
  }
}

function linkFromText(value: string) {
  const text = value.trim();
  if (!/^https?:\/\//i.test(text)) return null;
  return text;
}

function promptFromText(value: string) {
  const text = value.trim().replace(/\s+/g, " ");
  if (text.length < 8) return null;
  if (linkFromText(text)) return null;
  return text;
}

function getSpeechRecognition(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === "undefined") return null;
  const speechWindow = window as Window & {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  return speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition || null;
}

export function ProductLinkField() {
  const [value, setValue] = useState("");
  const [entries, setEntries] = useState<SavedEntry[]>([]);
  const [note, setNote] = useState("");
  const [ready, setReady] = useState(false);
  const [listening, setListening] = useState(false);
  const [talkSupported, setTalkSupported] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const threadRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setEntries(readEntries());
    setReady(true);
    setTalkSupported(Boolean(getSpeechRecognition()));
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries, ready]);

  useEffect(() => {
    const node = threadRef.current;
    if (!node) return;
    node.scrollTop = node.scrollHeight;
  }, [entries, listening]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  function addEntry(raw: string) {
    const url = linkFromText(raw);
    if (url) {
      setEntries((current) => {
        if (current.some((entry) => entry.kind === "link" && entry.text === url)) return current;
        return [...current, { id: crypto.randomUUID(), kind: "link", text: url }];
      });
      setValue("");
      setNote("");
      return;
    }

    const prompt = promptFromText(raw);
    if (prompt) {
      setEntries((current) => {
        if (current.some((entry) => entry.kind === "prompt" && entry.text === prompt)) return current;
        return [...current, { id: crypto.randomUUID(), kind: "prompt", text: prompt }];
      });
      setValue("");
      setNote("");
      return;
    }

    setNote("Send a product URL, or a short series prompt.");
  }

  function toggleTalk() {
    const Recognition = getSpeechRecognition();
    if (!Recognition) {
      setNote("Talk isn’t available in this browser. Type instead.");
      return;
    }

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const recognition = new Recognition();
    recognition.lang = "en-GB";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0]?.transcript ?? "")
        .join(" ")
        .trim();
      if (!transcript) return;
      setValue((current) => {
        const next = current.trim() ? `${current.trim()} ${transcript}` : transcript;
        return next;
      });
      setNote("");
    };
    recognition.onerror = () => {
      setListening(false);
      setNote("Couldn’t hear that. Try again, or type it.");
    };
    recognition.onend = () => {
      setListening(false);
      recognitionRef.current = null;
    };
    recognitionRef.current = recognition;
    setListening(true);
    setNote("Listening… speak your series idea.");
    recognition.start();
  }

  return (
    <div className="w-full text-left">
      <p className="max-w-[30rem] text-[1.25rem] leading-snug font-medium tracking-[-0.03em] text-[#1c1c1c] sm:text-[1.4rem]">
        Drop a product link, or write a series prompt.
        <br />
        Don’t panic. It’s only ten videos of you that the world will look at.
      </p>

      <form
        className="mt-5 w-full"
        onSubmit={(event) => {
          event.preventDefault();
          if (listening) {
            recognitionRef.current?.stop();
            setListening(false);
          }
          addEntry(value);
        }}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          const text =
            event.dataTransfer.getData("text/uri-list") || event.dataTransfer.getData("text/plain");
          addEntry(text);
        }}
      >
        <div className="flex min-h-[7.5rem] w-full flex-col rounded-[22px] bg-white px-4 pt-3 pb-2.5 shadow-[0_8px_30px_rgba(10,10,10,0.06)]">
          {entries.length ? (
            <div ref={threadRef} className="mb-2 flex max-h-28 flex-col gap-1.5 overflow-y-auto">
              {entries.map((entry) => (
                <div key={entry.id} className="flex items-start justify-between gap-2">
                  <p className="min-w-0 flex-1 text-[13px] leading-snug font-medium tracking-[-0.02em] text-[#1c1c1c]/75">
                    <span className="mr-2 text-[10px] font-semibold tracking-[0.08em] text-[#1c1c1c]/35 uppercase">
                      {entry.kind === "link" ? "Link" : "Prompt"}
                    </span>
                    {entry.kind === "link" ? (
                      <a
                        href={entry.text}
                        target="_blank"
                        rel="noreferrer"
                        className="break-all hover:opacity-70"
                      >
                        {entry.text}
                      </a>
                    ) : (
                      entry.text
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => setEntries((current) => current.filter((item) => item.id !== entry.id))}
                    aria-label="Remove"
                    className="shrink-0 text-[13px] font-semibold text-[#1c1c1c]/30 hover:text-[#1c1c1c]"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          ) : null}

          <label className="flex min-h-0 flex-1 flex-col">
            <span className="sr-only">Link or series idea</span>
            <textarea
              value={value}
              rows={3}
              onChange={(event) => {
                setValue(event.target.value);
                if (note && !listening) setNote("");
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  addEntry(value);
                }
              }}
              onPaste={(event) => {
                const text = event.clipboardData.getData("text");
                if (!linkFromText(text)) return;
                event.preventDefault();
                addEntry(text);
              }}
              placeholder={listening ? "Listening…" : "Link or series idea…"}
              aria-label="Link or series idea"
              className="min-h-[4.5rem] w-full flex-1 resize-none bg-transparent text-[15px] leading-snug font-medium tracking-[-0.02em] text-[#1c1c1c] outline-none placeholder:text-[#1c1c1c]/35"
            />
          </label>

          <div className="mt-1 flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={toggleTalk}
              aria-pressed={listening}
              aria-label={listening ? "Stop talking" : "Talk to it"}
              title={talkSupported ? (listening ? "Stop" : "Talk") : "Talk not supported here"}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                listening
                  ? "bg-[#1c1c1c] text-white"
                  : "text-[#1c1c1c]/55 hover:bg-black/5 hover:text-[#1c1c1c]"
              }`}
            >
              <MicIcon listening={listening} />
            </button>
            <button
              type="submit"
              aria-label="Send"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1c1c1c] text-white disabled:opacity-30"
              disabled={!value.trim()}
            >
              <SendIcon />
            </button>
          </div>
        </div>
      </form>

      {note ? <p className="mt-2 text-left text-[12px] font-medium text-[#1c1c1c]/50">{note}</p> : null}
    </div>
  );
}

function MicIcon({ listening }: { listening: boolean }) {
  return (
    <svg viewBox="0 0 18 18" className="h-[16px] w-[16px]" aria-hidden fill="none">
      <rect x="6.2" y="2.2" width="5.6" height="8.2" rx="2.8" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M4.2 8.4a4.8 4.8 0 0 0 9.6 0"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M9 13.2v2.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      {listening ? <circle cx="9" cy="16.2" r="0.9" fill="currentColor" /> : null}
    </svg>
  );
}

function SendIcon() {
  return (
    <svg viewBox="0 0 18 18" className="h-[15px] w-[15px]" aria-hidden fill="none">
      <path
        d="M3.2 9.2 14.5 3.4 9.8 14.6 8.2 10.1 3.2 9.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
