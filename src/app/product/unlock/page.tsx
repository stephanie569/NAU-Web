import type { Metadata } from "next";
import { NauLogoMark } from "@/components/NauLogoMark";
import { safeProductNextPath } from "@/lib/product-access";

export const metadata: Metadata = {
  title: "Unlock – Product",
  robots: { index: false, follow: false },
};

type UnlockPageProps = {
  searchParams: Promise<{ next?: string; error?: string }>;
};

export default async function ProductUnlockPage({ searchParams }: UnlockPageProps) {
  const params = await searchParams;
  const nextPath = safeProductNextPath(params.next);
  const error = params.error;

  const message =
    error === "config"
      ? "Access is not configured yet."
      : error
        ? "That password didn’t work."
        : null;

  return (
    <section className="flex min-h-svh items-center justify-center bg-[#1c1c1c] px-5 text-white">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex items-center gap-3">
          <NauLogoMark size="xs" className="text-[1.35rem] text-white" />
          <p className="text-[13px] font-medium tracking-[0.08em] text-white/45 uppercase">
            Product
          </p>
        </div>

        <h1 className="text-[1.75rem] font-semibold tracking-[-0.04em] text-white">
          Enter the password
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-white/55">
          This area is private. Unlock to continue.
        </p>

        <form action="/api/product/unlock" method="post" className="mt-8 space-y-4">
          <input type="hidden" name="next" value={nextPath} />
          <label className="block">
            <span className="sr-only">Password</span>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              required
              autoFocus
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-[15px] text-white outline-none placeholder:text-white/35 focus:border-white/35"
              placeholder="Password"
            />
          </label>
          {message ? (
            <p className="text-[14px] text-red-300" role="alert">
              {message}
            </p>
          ) : null}
          <button
            type="submit"
            className="w-full rounded-xl bg-white px-4 py-3 text-[15px] font-semibold tracking-[-0.02em] text-[#1c1c1c] transition hover:bg-white/90"
          >
            Unlock
          </button>
        </form>
      </div>
    </section>
  );
}
