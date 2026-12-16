"use client";

import "@fontsource/chewy/latin-400.css";
import { useEffect, useState } from "react";

function greeting(hour: number) {
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function DashboardWelcome() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  const time = now
    ? now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
    : "";
  const weekday = now ? now.toLocaleDateString("en-GB", { weekday: "long" }) : "";
  const day = now ? String(now.getDate()) : "";
  const month = now ? now.toLocaleDateString("en-GB", { month: "long" }) : "";

  return (
    <div className="flex items-start justify-between gap-4">
      <h1 className="min-w-0 font-['Chewy'] text-[2.75rem] leading-none font-normal tracking-[-0.01em] text-[#F1AFB7] uppercase sm:text-[3.4rem]">
        {now ? `${greeting(now.getHours())}, Stefani` : "Welcome, Stefani"}
      </h1>
      <div
        className="flex shrink-0 items-stretch rounded-[16px] bg-[#111] p-[6px] shadow-[0_16px_34px_rgba(0,0,0,0.18)]"
        aria-label={now ? `${time}, ${weekday} ${day} ${month}` : "Time and date"}
      >
        <div className="flex items-center justify-center rounded-[10px] bg-white px-3.5 py-2">
          <p className="text-[2.15rem] leading-none font-semibold tracking-[-0.06em] text-[#111] tabular-nums">
            {time || "––:––"}
          </p>
        </div>
        <div className="flex min-w-[5rem] flex-col items-center justify-between px-2 py-1.5 text-center text-white">
          <p className="text-[11px] leading-none font-medium">{weekday || "Today"}</p>
          <p className="text-[1.9rem] leading-none font-semibold tracking-[-0.04em]">{day || "–"}</p>
          <p className="text-[11px] leading-none font-medium">{month}</p>
        </div>
      </div>
    </div>
  );
}
