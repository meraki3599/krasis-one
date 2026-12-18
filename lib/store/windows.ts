"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Rect = { x: number; y: number; w: number; h: number };
export type WinState = {
  id: string;
  open: boolean;
  min: boolean;
  /** "full" = maximised; "left"/"right" = snapped halves; null = free rect (or fitted default when rect is null). */
  snap: "full" | "left" | "right" | null;
  rect: Rect | null;
  z: number;
};

type Windows = {
  wins: Record<string, WinState>;
  top: number;
  focus: (id: string) => void;
  open: (id: string, rect?: Rect) => void;
  close: (id: string) => void;
  minimise: (id: string) => void;
  restore: (id: string) => void;
  setRect: (id: string, rect: Rect) => void;
  setSnap: (id: string, snap: WinState["snap"]) => void;
};

const base = (id: string, z: number): WinState => ({ id, open: true, min: false, snap: null, rect: null, z });

export const useWindows = create<Windows>()(
  persist(
    (set, get) => ({
      wins: { main: base("main", 1) },
      top: 1,
      focus: (id) => {
        const w = get().wins[id];
        if (!w || w.z === get().top) return;
        const top = get().top + 1;
        set((s) => ({ top, wins: { ...s.wins, [id]: { ...w, z: top } } }));
      },
      open: (id, rect) => {
        const top = get().top + 1;
        const prev = get().wins[id];
        set((s) => ({ top, wins: { ...s.wins, [id]: { ...(prev ?? base(id, top)), open: true, min: false, z: top, rect: prev?.rect ?? rect ?? null } } }));
      },
      close: (id) => set((s) => (s.wins[id] ? { wins: { ...s.wins, [id]: { ...s.wins[id]!, open: false } } } : s)),
      minimise: (id) => set((s) => (s.wins[id] ? { wins: { ...s.wins, [id]: { ...s.wins[id]!, min: true } } } : s)),
      restore: (id) => {
        const top = get().top + 1;
        set((s) => (s.wins[id] ? { top, wins: { ...s.wins, [id]: { ...s.wins[id]!, min: false, open: true, z: top } } } : s));
      },
      setRect: (id, rect) => set((s) => (s.wins[id] ? { wins: { ...s.wins, [id]: { ...s.wins[id]!, rect, snap: null } } } : s)),
      setSnap: (id, snap) => set((s) => (s.wins[id] ? { wins: { ...s.wins, [id]: { ...s.wins[id]!, snap } } } : s)),
    }),
    { name: "k1-windows", version: 1, skipHydration: true, partialize: (s) => ({ wins: s.wins, top: s.top }) },
  ),
);
