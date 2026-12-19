"use client";

import "@fontsource/chewy/latin-400.css";
import { useEffect, useState } from "react";

function greeting(hour: number) {
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

type Sky = "clear" | "partly" | "cloud" | "fog" | "rain" | "snow" | "storm";

const SKY_LABEL: Record<Sky, string> = {
  clear: "Clear",
  partly: "Partly cloudy",
  cloud: "Cloudy",
  fog: "Fog",
  rain: "Rain",
  snow: "Snow",
  storm: "Thunderstorm",
};

function skyFor(code: number): Sky {
  if (code === 0) return "clear";
  if (code <= 2) return "partly";
  if (code === 3) return "cloud";
  if (code === 45 || code === 48) return "fog";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  if (code >= 95) return "storm";
  if (code >= 51) return "rain";
  return "cloud";
}

function CloudShape({ sun = false, rain = false, snow = false, storm = false }: { sun?: boolean; rain?: boolean; snow?: boolean; storm?: boolean }) {
  return (
    <svg viewBox="0 0 64 52" className="h-full w-full" aria-hidden="true">
      {sun ? (
        <>
          <circle cx="44" cy="16" r="13" fill="#f4aeb6" opacity="0.55" />
          <circle cx="44" cy="16" r="8" fill="#f7c9c8" />
        </>
      ) : null}
      <ellipse cx="27" cy="29" rx="13" ry="10" fill="#dfe4ea" />
      <ellipse cx="41" cy="27" rx="14" ry="11" fill="#eef1f5" />
      <ellipse cx="33" cy="21" rx="11" ry="9" fill="#f7f8fa" />
      <rect x="16" y="26" width="32" height="12" rx="6" fill="#f4f6f8" />
      {rain ? (
        <>
          <ellipse cx="26" cy="44" rx="1.7" ry="3.1" fill="#4d92dc" />
          <ellipse cx="36" cy="46" rx="1.7" ry="3.1" fill="#4d92dc" />
        </>
      ) : null}
      {snow ? (
        <>
          <circle cx="24" cy="44" r="1.8" fill="#fff" />
          <circle cx="33" cy="47" r="1.8" fill="#fff" />
          <circle cx="42" cy="43" r="1.8" fill="#fff" />
        </>
      ) : null}
      {storm ? <path d="M34 32 28.5 41h4.4L30 49l9-12h-4.6L37 32z" fill="#f2c14e" /> : null}
    </svg>
  );
}

function SkyArt({ sky, className }: { sky: Sky; className?: string }) {
  if (sky === "clear") {
    return (
      <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
        <circle cx="32" cy="26" r="16" fill="#f6b7bb" opacity="0.4" />
        <circle cx="32" cy="26" r="10" fill="#f08a62" />
      </svg>
    );
  }
  if (sky === "fog") {
    return (
      <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
        <ellipse cx="32" cy="24" rx="16" ry="8" fill="#e7ebf0" opacity="0.85" />
        <path d="M14 34h36M18 40h28" fill="none" stroke="#d5dbe3" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <span className={`block ${className ?? ""}`}>
      <CloudShape sun={sky === "partly"} rain={sky === "rain"} snow={sky === "snow"} storm={sky === "storm"} />
    </span>
  );
}

type DayForecast = { label: string; sky: Sky; high: number };
type Forecast = { temp: number; sky: Sky; city: string; high: number; low: number; days: DayForecast[] };

const WEATHER_CACHE = "nau-weather-v3";
/** IP lookup puts us in Varna; the studio is in Dobrich. */
const HOME = { city: "Dobrich", latitude: 43.5726, longitude: 27.8273 };

function readCachedForecast(): Forecast | null {
  try {
    const raw = sessionStorage.getItem(WEATHER_CACHE);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at?: number; forecast?: Forecast };
    const forecast = parsed.forecast;
    if (!parsed.at || !forecast || Date.now() - parsed.at > 10 * 60 * 1000) return null;
    if (typeof forecast.temp !== "number" || typeof forecast.city !== "string") return null;
    if (!Array.isArray(forecast.days) || forecast.days.length < 6) return null;
    return forecast;
  } catch {
    return null;
  }
}

function RangeArrow({ dir }: { dir: "up" | "down" }) {
  return (
    <svg viewBox="0 0 10 10" className={`h-2.5 w-2.5 ${dir === "up" ? "text-[#f0a3ab]" : "text-[#6aa6ea]"}`} aria-hidden="true">
      {dir === "up" ? <path d="M5 1.2 8.8 7.6H1.2Z" fill="currentColor" /> : <path d="M5 8.8 1.2 2.4h7.6Z" fill="currentColor" />}
    </svg>
  );
}

export function WeatherWidget() {
  const [forecast, setForecast] = useState<Forecast | null>(null);

  useEffect(() => {
    const cached = readCachedForecast();
    if (cached) {
      setForecast(cached);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const { latitude, longitude, city } = HOME;
        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=6`,
        );
        if (!weatherRes.ok) return;
        const weather = (await weatherRes.json()) as {
          current?: { temperature_2m?: number; weather_code?: number };
          daily?: { time?: string[]; weather_code?: number[]; temperature_2m_max?: number[]; temperature_2m_min?: number[] };
        };
        const temp = weather.current?.temperature_2m;
        const code = weather.current?.weather_code;
        const times = weather.daily?.time ?? [];
        const codes = weather.daily?.weather_code ?? [];
        const highs = weather.daily?.temperature_2m_max ?? [];
        const lows = weather.daily?.temperature_2m_min ?? [];
        if (typeof temp !== "number" || typeof code !== "number" || times.length < 6) return;
        const days = times.slice(0, 6).map((time, index) => ({
          label: new Date(`${time}T12:00:00`).toLocaleDateString("en-GB", { weekday: "short" }),
          sky: skyFor(codes[index] ?? 3),
          high: Math.round(highs[index] ?? temp),
        }));
        const next: Forecast = {
          temp: Math.round(temp),
          sky: skyFor(code),
          city,
          high: Math.round(highs[0] ?? temp),
          low: Math.round(lows[0] ?? temp),
          days,
        };
        if (cancelled) return;
        setForecast(next);
        sessionStorage.setItem(WEATHER_CACHE, JSON.stringify({ at: Date.now(), forecast: next }));
      } catch {
        /* leave the card quiet if the lookup fails */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const label = forecast
    ? `${forecast.temp} degrees, ${SKY_LABEL[forecast.sky]}, ${forecast.city}. High ${forecast.high}, low ${forecast.low}.`
    : "Weather";

  return (
    <section
      className="w-full rounded-[22px] bg-[#111] px-3 pt-3 pb-2.5 text-white shadow-[0_18px_40px_rgba(0,0,0,0.22)]"
      aria-label={label}
    >
      <div className="flex items-center gap-3">
        <SkyArt sky={forecast?.sky ?? "cloud"} className="h-9 w-11 shrink-0" />
        <div className="min-w-0">
          <p className="truncate text-[1.05rem] leading-none font-semibold tracking-[-0.03em]">
            {forecast?.city || "Weather"}
          </p>
          <p className="mt-1 text-[9px] font-medium tracking-[0.16em] text-white/55 uppercase">
            {forecast ? SKY_LABEL[forecast.sky] : "Loading"}
          </p>
        </div>
        <div className="ml-auto flex items-center gap-2 pl-2">
          <p className="text-[2rem] leading-none font-medium tracking-[-0.05em] text-white/95 tabular-nums">
            {forecast ? `${forecast.temp}°` : "–°"}
          </p>
          <div className="flex flex-col gap-1 text-[11px] leading-none font-medium text-white/70 tabular-nums">
            <span className="flex items-center gap-1">
              {forecast ? `${forecast.high}°` : "–°"}
              <RangeArrow dir="up" />
            </span>
            <span className="flex items-center gap-1">
              {forecast ? `${forecast.low}°` : "–°"}
              <RangeArrow dir="down" />
            </span>
          </div>
        </div>
      </div>
      <div className="my-2.5 border-t border-dashed border-white/20" />
      <div className="grid grid-cols-6 gap-1">
        {(forecast?.days ?? Array.from({ length: 6 }, () => null)).map((day, index) => {
          const wet = day?.sky === "rain" || day?.sky === "storm" || day?.sky === "snow";
          return (
            <div
              key={day?.label ?? index}
              className={`flex h-[4.15rem] flex-col items-center justify-between rounded-[16px] px-0.5 py-1.5 ${
                wet
                  ? "bg-gradient-to-b from-[#1a1a1a] from-40% to-[#2a6eaf]"
                  : "bg-[#1a1a1a] ring-1 ring-white/10"
              }`}
            >
              <span className="text-[10px] leading-none font-medium text-white/70">{day?.label ?? "–"}</span>
              <SkyArt sky={day?.sky ?? "cloud"} className="h-5 w-7" />
              <span className="text-[12px] leading-none font-semibold tabular-nums">{day ? `${day.high}°` : "–°"}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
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
    <div className="flex flex-col items-start gap-3 md:flex-row md:justify-between md:gap-4">
      <h1 className="min-w-0 font-['Chewy'] text-[2.2rem] leading-none font-normal tracking-[-0.01em] text-[#F1AFB7] uppercase sm:text-[3.4rem]">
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
