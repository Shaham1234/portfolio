"use client";
import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { Project } from "@/data/portfolio";

export default function Projects({ items }: { items: Project[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <MotionConfig reducedMotion="user">
      <div className="divide-y divide-line border-y border-line">
        {items.map((p, i) => {
          const isOpen = open === i;
          return (
            <article key={p.name} className="py-8">
              <p className="text-sm text-muted">{p.kind}</p>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight">{p.name}</h3>
              <p className="mt-3 max-w-2xl text-muted">{p.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                {p.stack.map((s) => <li key={s} className="badge">{s}</li>)}
              </ul>
              <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={`p-${i}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
                {isOpen ? "Hide details" : "Show details"}
                <ChevronDown size={16} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div id={`p-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="grid gap-8 pt-6 md:grid-cols-2">
                      <div className="space-y-5">
                        <div><h4 className="font-medium">The problem</h4><p className="mt-1 text-muted">{p.challenge}</p></div>
                        <div><h4 className="font-medium">What I did</h4><p className="mt-1 text-muted">{p.solution}</p></div>
                      </div>
                      <ul className="list-disc space-y-2 pl-5 text-muted marker:text-accent">
                        {p.highlights.map((h) => <li key={h}>{h}</li>)}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>
    </MotionConfig>
  );
}
