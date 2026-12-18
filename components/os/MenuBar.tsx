"use client";

import { useEffect, useState } from "react";
import { Check, ImageIcon, Search } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Popover } from "@/components/glass/Popover";
import { usePrefs } from "@/lib/store/prefs";
import { useUI } from "@/lib/store/ui";
import { business } from "@/lib/mock/emberOak";
import { wallpaperById, wallpapers, wallpaperSrc } from "@/lib/wallpapers";
import { useMounted } from "@/lib/hooks/useMounted";
import { useWallpaperId } from "./Wallpaper";
import { cn } from "@/lib/cn";

function Clock() {
  const mounted = useMounted();
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(t);
  }, []);
  if (!mounted) return <span className="w-28" />;
  const f = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
  return (
    <span className="k1-num" title="India Standard Time">
      {f.format(now).replace(",", "").replace(/\b(am|pm)\b/i, (m) => m.toLowerCase())}
    </span>
  );
}

export function WallpaperPicker({ grid = 3, onPick }: { grid?: number; onPick?: () => void }) {
  const current = useWallpaperId();
  const set = usePrefs((s) => s.set);
  const all = usePrefs((s) => s.wallpaper);
  const wp = wallpaperById(current);
  return (
    <div>
      <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${grid}, minmax(0, 1fr))` }} role="radiogroup" aria-label="Wallpaper">
        {wallpapers.map((w) => (
          <button
            key={w.id}
            type="button"
            role="radio"
            aria-checked={w.id === current}
            aria-label={`${w.title}, ${w.artist}`}
            onClick={() => {
              set({ wallpaper: { ...all, [business.id]: w.id } });
              onPick?.();
            }}
            className={cn(
              "relative aspect-[16/10] overflow-hidden rounded-[7px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)] outline-none focus-visible:ring-2 focus-visible:ring-accent",
              w.id === current && "ring-2 ring-accent",
            )}
            style={{ backgroundImage: `url(${w.lqip})`, backgroundSize: "cover" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={wallpaperSrc(w.id, 828)} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
            {w.id === current && (
              <span className="absolute right-1 bottom-1 grid size-4 place-items-center rounded-full bg-accent text-accent-ink">
                <Check className="size-2.5" strokeWidth={3} />
              </span>
            )}
          </button>
        ))}
      </div>
      <p className="mt-2.5 text-11 leading-snug text-ink-3">
        <span className="k1-serif text-13 text-ink-2">{wp.title}</span>
        <br />
        {wp.artist}, {wp.year} · The Met, Open Access (CC0)
      </p>
    </div>
  );
}

/** Slim 28px glass menu bar across the top of the desktop. */
export function MenuBar() {
  const setPalette = useUI((s) => s.setPalette);
  const [wpOpen, setWpOpen] = useState(false);
  const item = "flex h-[22px] items-center gap-1.5 rounded-[6px] px-2 text-12 text-ink-2 outline-none hover:bg-white/[0.08] hover:text-ink focus-visible:bg-white/[0.08]";
  return (
    <div className="glass fixed inset-x-0 top-0 z-[900] flex h-7 items-center gap-1 px-3" data-variant="toolbar" style={{ ["--g-radius" as string]: "0px", ["--g-shadow" as string]: "0 1px 0 rgb(0 0 0 / 0.2)" }} role="menubar" aria-label="Menu bar">
      <Logo className="mr-2 h-[13px]" priority />
      <span className="text-12 font-semibold text-ink">{business.name}</span>
      <span className="ml-1 text-12 text-ink-3">{business.area}</span>

      <div className="ml-auto flex items-center gap-0.5">
        <span className={cn(item, "hover:bg-transparent")} title="WhatsApp, Instagram and Google are connected (simulated)">
          <span className="k1-live-dot" aria-hidden="true" />
          Connected
        </span>
        <Popover
          open={wpOpen}
          onOpenChange={setWpOpen}
          align="end"
          className="w-[360px]"
          trigger={
            <button type="button" className={item} aria-label="Change wallpaper">
              <ImageIcon className="size-3.5" strokeWidth={1.6} />
            </button>
          }
        >
          <p className="k1-label mb-2">Wallpaper</p>
          <WallpaperPicker />
        </Popover>
        <button type="button" className={item} onClick={() => setPalette(true)} aria-label="Search and commands (⌘K)">
          <Search className="size-3.5" strokeWidth={1.6} />
          <kbd className="font-sans text-11 text-ink-3">⌘K</kbd>
        </button>
        <span className="px-2 text-12 text-ink-2">
          <Clock />
        </span>
      </div>
    </div>
  );
}
