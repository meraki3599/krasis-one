"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { AppWindow, CalendarPlus, Globe, ImagePlus, Megaphone, Search, TerminalSquare, Workflow, type LucideIcon } from "lucide-react";
import { Glass } from "@/components/glass/Glass";
import { Tooltip } from "@/components/glass/Tooltip";
import { useUI } from "@/lib/store/ui";
import { useWindows } from "@/lib/store/windows";
import { send } from "@/lib/agent-sim/runner";
import { useMounted } from "@/lib/hooks/useMounted";

export const windowMeta: Record<string, { title: string; icon: LucideIcon }> = {
  main: { title: "Krasis One", icon: AppWindow },
  activity: { title: "Activity log", icon: TerminalSquare },
  agent: { title: "Agent graph", icon: Workflow },
  booking: { title: "New booking", icon: CalendarPlus },
};

function Btn({ label, icon: Icon, onClick }: { label: string; icon: LucideIcon; onClick: () => void }) {
  return (
    <Tooltip content={label} side="right">
      <motion.button
        type="button"
        onClick={onClick}
        aria-label={label}
        whileTap={{ scale: 0.92 }}
        transition={{ type: "spring", stiffness: 420, damping: 30 }}
        className="grid size-8 place-items-center rounded-[9px] text-ink-2 outline-none hover:bg-white/[0.08] hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
      >
        <Icon className="size-4" strokeWidth={1.6} />
      </motion.button>
    </Tooltip>
  );
}

/** Floating vertical glass capsule on the left edge: quick actions + minimised windows. */
export function Toolbar() {
  const router = useRouter();
  const mounted = useMounted();
  const setTalk = useUI((s) => s.setTalk);
  const setPalette = useUI((s) => s.setPalette);
  const wins = useWindows((s) => s.wins);
  const { open, restore } = useWindows.getState();
  const minimised = mounted ? Object.values(wins).filter((w) => w.open && w.min) : [];
  const ask = (text: string) => {
    setTalk(true);
    void send(text);
  };

  return (
    <Glass variant="toolbar" radius={14} className="fixed top-1/2 left-5 z-[850] 2xl:left-8 flex w-11 -translate-y-1/2 flex-col items-center gap-0.5 py-1.5" role="toolbar" aria-label="Quick actions" aria-orientation="vertical">
      <Btn label="New campaign" icon={Megaphone} onClick={() => ask("Run a weekend offer")} />
      <Btn label="New booking" icon={CalendarPlus} onClick={() => open("booking")} />
      <Btn label="Generate creative" icon={ImagePlus} onClick={() => ask("Make a Christmas post")} />
      <Btn label="Website" icon={Globe} onClick={() => router.push("/app/website")} />
      <Btn label="Activity log" icon={TerminalSquare} onClick={() => open("activity")} />
      <Btn label="Agent graph" icon={Workflow} onClick={() => open("agent")} />
      <Btn label="Search  ⌘K" icon={Search} onClick={() => setPalette(true)} />
      <AnimatePresence>
        {minimised.length > 0 && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="flex flex-col items-center gap-0.5 overflow-hidden">
            <span className="my-1 h-px w-5 bg-white/[0.12]" />
            {minimised.map((w) => {
              const m = windowMeta[w.id] ?? windowMeta.main!;
              return <Btn key={w.id} label={`Restore ${m.title}`} icon={m.icon} onClick={() => restore(w.id)} />;
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </Glass>
  );
}
