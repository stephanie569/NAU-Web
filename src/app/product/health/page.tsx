import type { Metadata } from "next";
import { MoodboardBack } from "@/components/MoodboardBack";
import { MoodboardNav } from "@/components/MoodboardNav";
import { instagramHealth } from "@/lib/instagram";

export const metadata: Metadata = {
  title: "Health – nau studio",
  description: "Instagram performance for nau studio.",
  alternates: {
    canonical: "/product/health",
  },
};

export const dynamic = "force-dynamic";

export default async function HealthPage() {
  const health = await instagramHealth();

  return (
    <section className="flex min-h-svh bg-[#1c1c1c] text-[#1c1c1c]">
      <MoodboardNav />
      <div className="flex min-h-svh min-w-0 flex-1 flex-col bg-[#f5f5f5]">
        <header className="px-5 pt-5 md:px-7">
          <MoodboardBack fallback="/product" />
          <h1 className="mt-4 text-[1.7rem] leading-none font-semibold tracking-[-0.04em]">Health</h1>
          {health.connected ? (
            <p className="mt-2 text-[13px] font-medium text-[#1c1c1c]/50">@{health.username}</p>
          ) : null}
        </header>

        <div className="px-5 pt-6 pb-8 md:px-7">
          {health.connected ? (
            <>
              <div className="grid gap-3 sm:grid-cols-3">
                <Stat label="Followers" value={String(health.followers)} detail="On the account now" />
                <Stat
                  label="New followers"
                  value={health.newFollowers === null ? "—" : String(health.newFollowers)}
                  detail={health.dayLabel}
                />
                <Stat
                  label="New likes"
                  value={health.newLikes === null ? "—" : String(health.newLikes)}
                  detail={health.dayLabel}
                />
              </div>
              <p className="mt-3 max-w-xl text-[12px] leading-snug font-medium text-[#1c1c1c]/45">{health.note}</p>

              <h2 className="mt-8 text-[15px] font-semibold tracking-[-0.03em]">Posts and reels</h2>
              {health.media.length ? (
                <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {health.media.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="block overflow-hidden rounded-[16px] bg-white shadow-[0_8px_30px_rgba(10,10,10,0.06)]"
                      >
                        <span className="relative block aspect-[4/5] bg-[#f3f3f3]">
                          {item.image ? <img src={item.image} alt="" className="h-full w-full object-cover" /> : null}
                          <span className="absolute top-2 left-2 rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold tracking-[0.08em] uppercase">
                            {item.kind}
                          </span>
                        </span>
                        <span className="block px-3 py-2.5">
                          <span className="block text-[11px] font-medium text-[#1c1c1c]/40">
                            {item.when}
                          </span>
                          <span className="mt-0.5 block line-clamp-2 text-[13px] leading-snug font-medium tracking-[-0.03em]">
                            {item.caption}
                          </span>
                          <span className="mt-2 block text-[12px] font-semibold text-[#1c1c1c]/70">
                            {item.likes} likes · {item.comments} comments
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-[13px] font-medium text-[#1c1c1c]/50">No posts or reels came back.</p>
              )}
            </>
          ) : (
            <div className="max-w-xl rounded-[22px] bg-white p-5 shadow-[0_8px_30px_rgba(10,10,10,0.06)]">
              <p className="text-[15px] font-semibold tracking-[-0.03em]">
                {health.reason === "missing" ? "Connect Instagram" : "Instagram didn't answer"}
              </p>
              <p className="mt-2 text-[13px] leading-relaxed font-medium text-[#1c1c1c]/60">
                {health.reason === "missing"
                  ? "New followers, new likes, and how each post and reel performed come from your professional Instagram account. Add the account token and user id, then restart the app."
                  : health.message}
              </p>
              {health.reason === "missing" ? (
                <p className="mt-3 text-[12px] leading-relaxed font-medium text-[#1c1c1c]/45">
                  In .env.local: INSTAGRAM_ACCESS_TOKEN and INSTAGRAM_USER_ID. The account needs to be a professional Instagram account with insights turned on.
                </p>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-[18px] bg-white px-4 py-4 shadow-[0_8px_30px_rgba(10,10,10,0.06)]">
      <p className="text-[11px] font-semibold tracking-[0.14em] text-[#1c1c1c]/40 uppercase">{label}</p>
      <p className="mt-2 text-[2rem] leading-none font-semibold tracking-[-0.04em] tabular-nums">{value}</p>
      <p className="mt-1.5 text-[12px] font-medium text-[#1c1c1c]/45">{detail}</p>
    </div>
  );
}
