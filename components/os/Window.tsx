"use client";

import { motion } from "motion/react";
import { useRef, useState, type ReactNode, type PointerEvent as RPointerEvent } from "react";
import { Maximize2, Minus, X } from "lucide-react";
import { useWindows, type Rect } from "@/lib/store/windows";
import { cn } from "@/lib/cn";

const MIN_W = 420;
const MIN_H = 300;

export type WorkArea = { w: number; h: number };

function resolveRect(snap: "full" | "left" | "right" | null, rect: Rect | null, area: WorkArea, fallback: Rect): Rect {
  const g = 12;
  if (snap === "full") return { x: 0, y: 0, w: area.w, h: area.h };
  if (snap === "left") return { x: 0, y: 0, w: (area.w - g) / 2, h: area.h };
  if (snap === "right") return { x: (area.w + g) / 2, y: 0, w: (area.w - g) / 2, h: area.h };
  const r = rect ?? fallback;
  const w = Math.min(Math.max(r.w, MIN_W), area.w);
  const h = Math.min(Math.max(r.h, MIN_H), area.h);
  return { x: Math.min(Math.max(r.x, 0), area.w - 80), y: Math.min(Math.max(r.y, 0), area.h - 40), w, h };
}

/** Window controls: three small neutral circles; symbols appear on hover (not traffic-light colours). */
function Controls({ onClose, onMin, onMax, closable }: { onClose?: () => void; onMin: () => void; onMax: () => void; closable: boolean }) {
  const btn =
    "grid size-3 place-items-center rounded-full bg-white/[0.16] text-transparent transition-colors group-hover/ctl:text-black/70 hover:bg-white/[0.32] focus-visible:text-black/70 focus-visible:outline-1 focus-visible:outline-accent [&_svg]:size-2 [&_svg]:stroke-[3]";
  return (
    <div className="group/ctl flex items-center gap-2 pl-3.5" onPointerDown={(e) => e.stopPropagation()} onDoubleClick={(e) => e.stopPropagation()}>
      <button type="button" className={cn(btn, !closable && "opacity-40")} onClick={onClose} disabled={!closable} aria-label="Close window">
        <X />
      </button>
      <button type="button" className={btn} onClick={onMin} aria-label="Minimise window">
        <Minus />
      </button>
      <button type="button" className={btn} onClick={onMax} aria-label="Maximise window">
        <Maximize2 />
      </button>
    </div>
  );
}

export function Window({
  id,
  title,
  toolbar,
  children,
  area,
  fallback,
  closable = true,
  className,
  bodyClassName,
}: {
  id: string;
  title: ReactNode;
  toolbar?: ReactNode;
  children: ReactNode;
  area: WorkArea;
  /** Initial rect. Omit to fill the work area (CSS-only, so it renders on the server and on phones). */
  fallback?: Rect;
  closable?: boolean;
  className?: string;
  bodyClassName?: string;
}) {
  const win = useWindows((s) => s.wins[id]);
  const { focus, setRect, setSnap, minimise, close } = useWindows.getState();
  const [live, setLive] = useState<Rect | null>(null);
  const [preview, setPreview] = useState<"left" | "right" | "full" | null>(null);
  const drag = useRef<{ kind: "move" | "resize"; sx: number; sy: number; r: Rect } | null>(null);

  if (!win || !win.open) return null;
  const full = { x: 0, y: 0, w: area.w, h: area.h };
  const fitted = !live && (win.snap === "full" || (!win.snap && !win.rect && !fallback));
  const rect = live ?? resolveRect(win.snap, win.rect, area, fallback ?? full);

  const begin = (kind: "move" | "resize", e: RPointerEvent) => {
    if (e.button !== 0) return;
    focus(id);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    // Un-snapping a maximised window by dragging restores its free size under the pointer.
    let r = rect;
    if (kind === "move" && win.snap) {
      const free = resolveRect(null, win.rect, area, fallback ?? { x: area.w * 0.1, y: 0, w: area.w * 0.8, h: area.h * 0.85 });
      r = { ...free, x: e.clientX - free.w / 2, y: 0 };
    }
    drag.current = { kind, sx: e.clientX, sy: e.clientY, r };
  };
  const move = (e: RPointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (d.kind === "move") {
      setLive({ ...d.r, x: d.r.x + dx, y: Math.max(0, d.r.y + dy) });
      const host = (e.currentTarget as HTMLElement).closest("[data-workarea]")?.getBoundingClientRect();
      if (host) {
        const px = e.clientX - host.left;
        const py = e.clientY - host.top;
        setPreview(py < 6 ? "full" : px < 10 ? "left" : px > host.width - 10 ? "right" : null);
      }
    } else {
      setLive({ ...d.r, w: Math.max(MIN_W, d.r.w + dx), h: Math.max(MIN_H, d.r.h + dy) });
    }
  };
  const end = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (preview) setSnap(id, preview);
    else if (live) setRect(id, live);
    setLive(null);
    setPreview(null);
  };

  const pv = preview ? resolveRect(preview, null, area, full) : null;

  return (
    <>
      {pv && (
        <div
          className="pointer-events-none absolute rounded-window bg-white/[0.06] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.18)] backdrop-blur-sm"
          style={{ left: pv.x, top: pv.y, width: pv.w, height: pv.h, zIndex: 999 }}
        />
      )}
      <motion.section
        role="dialog"
        aria-label={typeof title === "string" ? title : id}
        onPointerDownCapture={() => focus(id)}
        initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
        animate={win.min ? { opacity: 0, scale: 0.4, x: -rect.x, y: rect.h * 0.4, filter: "blur(4px)", pointerEvents: "none" } : { opacity: 1, scale: 1, x: 0, y: 0, filter: "blur(0px)", pointerEvents: "auto" }}
        exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
        transition={{ type: "spring", stiffness: 380, damping: 34 }}
        className={cn("glass absolute flex flex-col overflow-hidden", className)}
        data-variant="window"
        style={{
          ...(fitted ? { inset: 0 } : { left: rect.x, top: rect.y, width: rect.w, height: rect.h }),
          zIndex: win.z,
          ["--g-radius" as string]: "var(--k1-r-window)",
          transformOrigin: "0% 100%",
        }}
        aria-hidden={win.min || undefined}
      >
        <header
          className="relative z-[3] flex h-10 max-lg:hidden shrink-0 cursor-default items-center gap-3 border-b border-white/[0.07] select-none"
          onPointerDown={(e) => begin("move", e)}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={end}
          onDoubleClick={() => setSnap(id, win.snap === "full" ? null : "full")}
        >
          <Controls closable={closable} onClose={() => close(id)} onMin={() => minimise(id)} onMax={() => setSnap(id, win.snap === "full" ? null : "full")} />
          <div className="pointer-events-none absolute inset-x-0 text-center text-13 font-medium text-ink-2">{title}</div>
          <div className="ml-auto flex items-center gap-1 pr-2" onPointerDown={(e) => e.stopPropagation()}>
            {toolbar}
          </div>
        </header>
        <div className={cn("relative z-[2] min-h-0 flex-1", bodyClassName)}>{children}</div>
        {!win.snap && !fitted && (
          <div
            className="absolute right-0 bottom-0 z-[4] size-4 cursor-nwse-resize"
            onPointerDown={(e) => begin("resize", e)}
            onPointerMove={move}
            onPointerUp={end}
            onPointerCancel={end}
            aria-hidden="true"
          />
        )}
      </motion.section>
    </>
  );
}
