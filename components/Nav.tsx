"use client";
import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const links = [["About", "#about"], ["Skills", "#skills"], ["Experience", "#experience"], ["Projects", "#projects"], ["Education", "#education"], ["Contact", "#contact"]];

export default function Nav({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
          <a href="#top" className="font-semibold tracking-tight">{name}</a>
          <ul className="hidden items-center gap-6 text-sm text-muted md:flex">
            {links.map(([l, h]) => <li key={h}><a href={h} className="transition-colors hover:text-fg">{l}</a></li>)}
          </ul>
          <div className="flex items-center">
            <ThemeToggle />
            <button className="rounded-md p-2 text-muted md:hidden" onClick={() => setOpen(!open)}
              aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
        <AnimatePresence>
          {open && (
            <motion.ul id="mobile-menu" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-line px-5 md:hidden">
              {links.map(([l, h]) => (
                <li key={h}><a href={h} onClick={() => setOpen(false)} className="block py-3 text-muted hover:text-fg">{l}</a></li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
