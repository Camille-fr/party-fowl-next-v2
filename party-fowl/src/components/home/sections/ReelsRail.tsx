import type { HomeReel } from "@/content/home.mock";

type ReelsRailProps = {
  reels: HomeReel[];
};

export default function ReelsRail({ reels }: ReelsRailProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Fresh Reels</h3>
        <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">See more</p>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {reels.map((reel) => (
          <div
            key={reel.title}
            className="min-w-[180px] rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm dark:border-zinc-800 dark:bg-zinc-900"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-zinc-400">{reel.tag}</p>
            <p className="mt-2 font-semibold text-zinc-900 dark:text-zinc-50">{reel.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
