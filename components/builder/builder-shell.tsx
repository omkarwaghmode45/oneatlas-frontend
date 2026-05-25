"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { BuilderCanvas } from "./builder-canvas";
import { BuilderLeftPanel } from "./builder-left-panel";
import { BuilderRightPanel } from "./builder-right-panel";
import { BuilderStatusBar } from "./builder-status-bar";
import { BuilderTopBar } from "./builder-top-bar";
import { ConversationStrip } from "./conversation-strip";

export function BuilderShell({ compact = false }: { compact?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className={cn("w-full min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#08111f] shadow-operational ring-1 ring-white/[.03]", compact ? "h-[38rem] xl:h-[40rem]" : "min-h-[46rem]")}
    >
      <BuilderTopBar />
      <div className={cn("grid min-h-0", compact ? "h-[28rem] xl:h-[30rem] grid-cols-1 md:grid-cols-[12.5rem_minmax(0,1fr)] 2xl:grid-cols-[13.5rem_minmax(0,1fr)_13.5rem]" : "h-[34rem] grid-cols-1 lg:grid-cols-[minmax(15rem,18vw)_minmax(0,1fr)_minmax(16rem,20vw)]") }>
        <BuilderLeftPanel />
        <BuilderCanvas />
        <div className={cn("min-h-0 min-w-0", compact ? "hidden 2xl:block" : "hidden lg:block")}>
          <BuilderRightPanel />
        </div>
      </div>
      <ConversationStrip />
      <BuilderStatusBar />
    </motion.div>
  );
}
