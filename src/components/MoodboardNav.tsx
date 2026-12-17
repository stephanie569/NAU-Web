"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { NauLogoMark } from "@/components/NauLogoMark";

const STORAGE_KEY = "nau-moodboard-nav-collapsed";

function DashboardIcon() {
  return (
    <svg viewBox="0 0 18 18" aria-hidden className="h-[18px] w-[18px]" fill="none">
      <rect x="2" y="2" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="10" y="2" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="2" y="10" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="10" y="10" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function HealthIcon() {
  return (
    <svg viewBox="0 0 18 18" aria-hidden className="h-[18px] w-[18px]" fill="none">
      <path d="M2 9h3l1.6-3.2L9.2 12l1.5-3H16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ClientsIcon() {
  return (
    <svg viewBox="0 0 18 18" aria-hidden className="h-[18px] w-[18px]" fill="none">
      <circle cx="6.2" cy="6" r="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12.2" cy="6.4" r="1.7" stroke="currentColor" strokeWidth="1.6" />
      <path d="M2.4 14.6c.5-2.2 2.1-3.3 3.8-3.3s3.3 1.1 3.8 3.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M10.2 14.6c.4-1.6 1.5-2.5 2.8-2.5 1.2 0 2.2.8 2.6 2.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 18 18" aria-hidden className="h-[18px] w-[18px]" fill="none">
      <rect x="3.5" y="8" width="11" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M6 8V5.8a3 3 0 0 1 6 0V8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WebsiteIcon() {
  return (
    <svg viewBox="0 0 18 18" aria-hidden className="h-[18px] w-[18px]" fill="none">
      <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M2.5 9h13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M9 2.5c1.7 1.8 2.6 4 2.6 6.5S10.7 13.7 9 15.5C7.3 13.7 6.4 11.5 6.4 9S7.3 4.3 9 2.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const pages = [
  {
    href: "/product",
    label: "Dashboard",
    icon: DashboardIcon,
    active: (pathname: string) => pathname === "/product",
  },
  {
    href: "/product/clients",
    label: "Project",
    icon: ClientsIcon,
    active: (pathname: string) =>
      pathname.startsWith("/product/clients") || pathname.startsWith("/product/project"),
  },
  {
    href: "/product/health",
    label: "Health",
    icon: HealthIcon,
    active: (pathname: string) => pathname.startsWith("/product/health"),
  },
];

export function MoodboardNav() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    setCollapsed(localStorage.getItem(STORAGE_KEY) === "1");
  }, []);

  function toggle() {
    setCollapsed((current) => {
      const next = !current;
      localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      return next;
    });
  }

  return (
    <aside
      className={`flex shrink-0 flex-col py-5 transition-[width,padding] duration-200 ${
        collapsed ? "w-[72px] items-center px-2" : "w-[200px] px-4"
      }`}
    >
      <button
        type="button"
        onClick={toggle}
        aria-expanded={!collapsed}
        aria-label={collapsed ? "Open the menu" : "Minimise the menu"}
        className="mb-8 flex h-11 items-center px-2 text-white"
      >
        <NauLogoMark size="xs" className="text-[1.35rem] text-white" />
      </button>
      <nav className={`flex flex-1 flex-col gap-1 ${collapsed ? "items-center" : ""}`}>
        {pages.map((page) => {
          const current = page.active(pathname);
          const Icon = page.icon;
          return (
            <Link
              key={page.href}
              href={page.href}
              aria-current={current ? "page" : undefined}
              aria-label={page.label}
              title={page.label}
              className={`flex items-center rounded-xl text-[14px] font-semibold tracking-[-0.03em] ${
                collapsed ? "h-10 w-10 justify-center" : "gap-2.5 px-3 py-2.5"
              } ${current ? "bg-white text-[#1c1c1c]" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
            >
              <Icon />
              {collapsed ? null : page.label}
            </Link>
          );
        })}
      </nav>
      <div
        className={`mt-auto flex flex-col gap-1 pt-4 ${collapsed ? "items-center" : ""}`}
      >
        <Link
          href="/"
          aria-label="Open website"
          title="Website"
          className={`flex items-center rounded-xl text-[14px] font-semibold tracking-[-0.03em] text-white/45 hover:bg-white/10 hover:text-white ${
            collapsed ? "h-10 w-10 justify-center" : "gap-2.5 px-3 py-2.5"
          }`}
        >
          <WebsiteIcon />
          {collapsed ? null : "Website"}
        </Link>
        <form action="/api/product/lock" method="post">
          <button
            type="submit"
            aria-label="Lock product area"
            title="Lock"
            className={`flex items-center rounded-xl text-[14px] font-semibold tracking-[-0.03em] text-white/45 hover:bg-white/10 hover:text-white ${
              collapsed ? "h-10 w-10 justify-center" : "w-full gap-2.5 px-3 py-2.5"
            }`}
          >
            <LockIcon />
            {collapsed ? null : "Lock"}
          </button>
        </form>
      </div>
    </aside>
  );
}
