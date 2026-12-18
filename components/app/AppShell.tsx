"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { CalendarDays, Home, Inbox, MessageCircle, MoreHorizontal } from "lucide-react";
import { TabBar } from "@/components/glass/TabBar";
import { MenuBar } from "@/components/os/MenuBar";
import { Sidebar, useCounts } from "@/components/os/Sidebar";
import { Toolbar } from "@/components/os/Toolbar";
import { TalkBar } from "@/components/os/TalkBar";
import { CommandPalette } from "@/components/os/CommandPalette";
import { SideWindows } from "@/components/os/SideWindows";
import { Window, type WorkArea } from "@/components/os/Window";
import { useDemo } from "@/lib/store/demo";
import { usePrefs } from "@/lib/store/prefs";
import { useUI } from "@/lib/store/ui";
import { useWindows } from "@/lib/store/windows";
import { sectionById } from "@/lib/nav";
import { business } from "@/lib/mock/emberOak";

function useWorkArea(ref: React.RefObject<HTMLDivElement | null>): WorkArea {
  const [area, setArea] = useState<WorkArea>({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => e && setArea({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return area;
}

/**
 * Gallery OS shell.
 * Desktop: painting wallpaper · 28px menu bar · floating main window (sidebar + content) and side windows ·
 * vertical quick-action toolbar · "Talk to Krasis One" pill · ⌘K.
 * Phone: a full-height smoked-glass screen over the painting, floating tab bar, Talk pill above it.
 */
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const counts = useCounts();
  const workRef = useRef<HTMLDivElement>(null);
  const area = useWorkArea(workRef);

  // Persisted stores hydrate after mount so server HTML and first paint match.
  useEffect(() => {
    void Promise.resolve(usePrefs.persist.rehydrate());
    void Promise.resolve(useWindows.persist.rehydrate());
    void Promise.resolve(useDemo.persist.rehydrate()).then(() => {
      const s = useDemo.getState();
      for (const m of s.chat) if (m.running || m.streaming) s.patchChat(m.id, { running: false, streaming: false, steps: m.steps?.map((x) => ({ ...x, done: true })) });
    });
  }, []);

  const section = pathname.split("/")[2] ?? "home";
  const meta = sectionById(section);
  const immersive = useUI((s) => s.immersive);
  const inChat = section === "chat";
  const mobileTabs = ["home", "chat", "inbox", "bookings"];

  return (
    <>
      <div className="max-lg:hidden">
        <MenuBar />
        <Toolbar />
      </div>

      <div ref={workRef} data-workarea className="fixed inset-0 lg:top-12 lg:right-8 lg:bottom-[76px] lg:left-[84px] 2xl:right-16 2xl:left-[110px]">
        <Window
          id="main"
          title={
            <span>
              {meta?.label ?? "Krasis One"} <span className="text-ink-3">— {business.short}</span>
            </span>
          }
          area={area}
          closable={false}
          className="max-lg:!rounded-none"
        >
          <div className="flex h-full">
            <div className="max-lg:hidden">
              <Sidebar active={section} />
            </div>
            <main id="content" className="k1-scroll relative h-full min-w-0 flex-1 overflow-y-auto overscroll-contain">
              {children}
            </main>
          </div>
        </Window>
        <SideWindows area={area} />
      </div>

      <TalkBar hidden={inChat || immersive} className="bottom-4 max-lg:bottom-[calc(88px+env(safe-area-inset-bottom))]" />

      {!inChat && !immersive && (
        <div className="lg:hidden">
          <TabBar
            value={mobileTabs.includes(section) ? section : "more"}
            onChange={(v) => router.push(`/app/${v}`)}
            items={[
              { value: "home", label: "Home", icon: <Home /> },
              { value: "chat", label: "Chat", icon: <MessageCircle /> },
              { value: "inbox", label: "Inbox", icon: <Inbox />, badge: counts.inbox },
              { value: "bookings", label: "Bookings", icon: <CalendarDays /> },
              { value: "more", label: "More", icon: <MoreHorizontal />, badge: counts.approvals },
            ]}
          />
        </div>
      )}
      <CommandPalette />
    </>
  );
}
