"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Globe, Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "@/components/providers";

const emptySubscribe = () => () => {};
const getClientMounted = () => true;
const getServerMounted = () => false;

const NAV_KEYS = [
  { id: "about", key: "about" },
  { id: "experience", key: "experience" },
  { id: "apps", key: "apps" },
  { id: "open-source", key: "openSource" },
  { id: "skills", key: "skills" },
  { id: "contact", key: "contact" },
] as const;

export function Navbar() {
  const { locale, toggleLocale, t } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientMounted,
    getServerMounted
  );
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_KEYS.map((n) => document.getElementById(n.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <>
      {/* Top scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-400"
      />

      <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between rounded-2xl border border-black/8 bg-white/75 px-3 shadow-[0_8px_30px_rgba(0,0,0,0.04)] backdrop-blur-2xl sm:px-4 dark:border-white/10 dark:bg-[#0e0e12]/75 dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
          {/* Brand mark */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#111113] font-mono text-[11px] font-bold text-white transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105 dark:bg-white dark:text-[#070709]">
              AN
            </span>
            <span className="hidden text-zinc-900 sm:inline dark:text-zinc-100">
              {locale === "en" ? "Amirmahdi" : "امیرمهدی"}
            </span>
          </a>

          {/* Desktop pill navigation with active spring highlight */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 md:flex"
          >
            {NAV_KEYS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative rounded-xl px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    active
                      ? "text-zinc-950 dark:text-white"
                      : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-black/[0.06] dark:bg-white/[0.1]"
                    />
                  )}
                  <span className="relative z-10">{t.nav[item.key]}</span>
                </a>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label="Switch language"
              className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-black/10 bg-white/80 px-2.5 text-xs font-semibold text-zinc-700 transition-all hover:border-indigo-500/50 hover:text-indigo-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{locale === "en" ? "فا" : "EN"}</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label="Toggle color theme"
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-black/10 bg-white/80 text-zinc-700 transition-all hover:border-indigo-500/50 hover:text-indigo-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
            >
              {mounted ? (
                <motion.span
                  key={isDark ? "sun" : "moon"}
                  initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  {isDark ? (
                    <Sun className="h-3.5 w-3.5" />
                  ) : (
                    <Moon className="h-3.5 w-3.5" />
                  )}
                </motion.span>
              ) : (
                <span className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-black/10 bg-white/80 text-zinc-700 md:hidden dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200"
            >
              {menuOpen ? (
                <X className="h-3.5 w-3.5" />
              ) : (
                <Menu className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl border border-black/10 bg-white/95 p-2 shadow-xl backdrop-blur-2xl md:hidden dark:border-white/10 dark:bg-[#0e0e12]/95"
            >
              <div className="flex flex-col gap-0.5">
                {NAV_KEYS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-700 hover:bg-black/[0.05] dark:text-zinc-200 dark:hover:bg-white/[0.08]"
                  >
                    {t.nav[item.key]}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
