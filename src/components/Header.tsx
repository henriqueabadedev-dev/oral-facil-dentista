"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { OralFacilWordmark } from "@/components/Icons";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { NAV, SITE } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-50 text-white transition-all duration-300 ${scrolled && !open ? "bg-navy-900/95 shadow-lg backdrop-blur-md" : open ? "bg-navy-900" : "bg-transparent"}`}>
      <div className="container-x flex h-[4.5rem] items-center justify-between">
        <a href="#topo" className="flex items-center" aria-label={`${SITE.fullName} – início`}>
          <OralFacilWordmark light />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-white/85 transition-colors hover:text-cyan-400">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block"><WhatsAppButton label="Agendar consulta" variant="outline-light" icon={false} className="!min-h-11" location="header" /></div>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/40 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            className="fixed inset-x-0 bottom-0 top-[4.5rem] z-50 overflow-y-auto bg-navy-900 px-5 pb-10 pt-4 text-white lg:hidden"
            initial={reduce ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <nav aria-label="Menu mobile">
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-5 text-xl font-semibold">
                      {item.label}
                      <span aria-hidden="true" className="text-cyan-400">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <WhatsAppButton className="mt-8 w-full" location="menu-mobile" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
