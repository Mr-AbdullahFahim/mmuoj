"use client";

import { AnimatePresence, motion, useScroll } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";
import { ease } from "./Motion";
import { DownloadIcon } from "./icons";

export function Header({ logo }: { logo: string | null }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  const menu = useRef<HTMLDialogElement>(null);
  const { scrollYProgress } = useScroll();

  // Lock the page while the menu is open, and close it if the screen becomes desktop-sized.
  useEffect(() => {
    if (!open) return;
    menu.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = () => desktop.matches && setOpen(false);
    desktop.addEventListener("change", onChange);
    return () => {
      document.documentElement.style.overflow = "";
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      // The active section is the last one whose top has passed the upper third.
      let current = "";
      for (const { id } of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight / 3) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
    <header className={`sticky top-0 z-40 bg-mist/95 backdrop-blur transition-shadow ${scrolled ? "shadow-[0_1px_12px_rgb(16_35_28/0.12)]" : ""}`}>
      <div className={`wrap flex items-center justify-between transition-[height] duration-300 ${scrolled ? "h-16" : "h-20"}`}>
        <Logo src={logo} />

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link key={item.id} href={`/#${item.id}`} aria-current={active === item.id}
              className="relative py-1 font-semibold transition-colors hover:text-leaf">
              {item.label}
              {active === item.id && (
                <motion.span layoutId="nav-line" className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded bg-leaf" />
              )}
            </Link>
          ))}
        </nav>

        <button type="button" className="-mr-2 grid h-11 w-11 place-content-center gap-[5px] md:hidden" aria-haspopup="dialog"
          aria-expanded={open} aria-label="Open menu" onClick={() => setOpen(true)}>
          {[0, 1, 2].map((i) => <span key={i} className="h-0.5 w-6 rounded bg-ink" />)}
        </button>
      </div>
      <motion.div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-lamp" style={{ scaleX: scrollYProgress }} />
    </header>

    {/* Outside the header: its backdrop blur would otherwise confine a fixed menu. */}
    <dialog ref={menu} aria-label="Menu" onClose={() => setOpen(false)}
      onCancel={(e) => { e.preventDefault(); setOpen(false); }}
      className="menu h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent">
      <AnimatePresence onExitComplete={() => menu.current?.close()}>
        {open && (
          <motion.div className="flex h-full flex-col overflow-y-auto bg-night text-white"
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            transition={{ duration: 0.55, ease }}>
            <div className="wrap flex h-20 shrink-0 items-center justify-between" onClick={(e) => (e.target as Element).closest("a") && setOpen(false)}>
              <Logo src={logo} />
              <motion.button type="button" aria-label="Close menu" onClick={() => setOpen(false)}
                className="-mr-2 grid h-11 w-11 place-items-center text-3xl"
                initial={{ rotate: -90 }} animate={{ rotate: 0 }} whileTap={{ scale: 0.85 }}>
                <span aria-hidden="true">&times;</span>
              </motion.button>
            </div>

            <motion.nav aria-label="Mobile" className="wrap my-auto py-6" initial="hidden" animate="shown"
              variants={{ shown: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }}>
              {nav.map((item) => (
                <motion.div key={item.id} variants={{ hidden: { opacity: 0, x: -32 }, shown: { opacity: 1, x: 0 } }}>
                  <Link href={`/#${item.id}`} onClick={() => setOpen(false)} aria-current={active === item.id}
                    className="block border-b border-white/15 py-4 font-display text-4xl font-bold aria-[current=true]:text-lamp">
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </motion.nav>

            <motion.div className="wrap shrink-0 pb-[calc(2rem+env(safe-area-inset-bottom))]"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
              <Link href="/#download" onClick={() => setOpen(false)} className="btn btn-lamp w-full"><DownloadIcon /> Get the app</Link>
              <a href={`mailto:${site.email}`} className="mt-4 block break-all text-center text-white/75">{site.email}</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
    </>
  );
}
