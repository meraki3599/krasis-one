"use client";

import { CloudOff, RotateCw, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { GlassButton } from "./GlassButton";

export function Skeleton({ className, rounded = "12px" }: { className?: string; rounded?: string }) {
  return <div className={cn("k1-shimmer", className)} style={{ borderRadius: rounded }} aria-hidden="true" />;
}

/** Small glass illustration used by empty states. */
function EmptyArt() {
  return (
    <svg width="112" height="88" viewBox="0 0 112 88" aria-hidden="true">
      <defs>
        <radialGradient id="ea-orb" cx="38%" cy="32%" r="70%">
          <stop offset="0" stopColor="#fff3dc" />
          <stop offset="0.45" stopColor="#ffb547" />
          <stop offset="1" stopColor="#5e3a10" />
        </radialGradient>
        <linearGradient id="ea-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.03" />
        </linearGradient>
      </defs>
      <rect x="10" y="22" width="70" height="52" rx="14" fill="url(#ea-card)" stroke="rgb(255 255 255 / 0.18)" />
      <rect x="30" y="12" width="70" height="52" rx="14" fill="url(#ea-card)" stroke="rgb(255 255 255 / 0.24)" />
      <rect x="42" y="28" width="34" height="5" rx="2.5" fill="rgb(255 255 255 / 0.3)" />
      <rect x="42" y="38" width="46" height="5" rx="2.5" fill="rgb(255 255 255 / 0.16)" />
      <circle cx="86" cy="62" r="12" fill="url(#ea-orb)" />
    </svg>
  );
}

export function EmptyState({ title, body, action, className }: { title: string; body?: string; action?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center px-6 py-10 text-center", className)}>
      <EmptyArt />
      <h3 className="k1-title mt-5 text-20 text-ink">{title}</h3>
      {body && <p className="mt-1.5 max-w-xs text-15 text-ink-2">{body}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({ title = "Couldn't load this", body = "Check your connection and try again.", onRetry, className }: { title?: string; body?: string; onRetry?: () => void; className?: string }) {
  return (
    <div role="alert" className={cn("flex flex-col items-center px-6 py-10 text-center", className)}>
      <span className="inline-flex size-12 items-center justify-center rounded-full bg-danger-tint text-danger">
        <TriangleAlert className="size-5" />
      </span>
      <h3 className="k1-title mt-4 text-17 text-ink">{title}</h3>
      <p className="mt-1 max-w-xs text-15 text-ink-2">{body}</p>
      {onRetry && (
        <GlassButton className="mt-5" size="sm" onClick={onRetry} leading={<RotateCw className="size-4" />}>
          Try again
        </GlassButton>
      )}
    </div>
  );
}

export function OfflineBanner({ className }: { className?: string }) {
  return (
    <div
      role="status"
      className={cn("glass inline-flex h-9 items-center gap-2 px-4 text-13 font-medium text-warning", className)}
      data-variant="thick"
      data-legible=""
      data-shape="pill"
      style={{ "--g-radius": "999px" } as never}
    >
      <CloudOff className="size-4" /> You&apos;re offline — changes will sync when you&apos;re back.
    </div>
  );
}
