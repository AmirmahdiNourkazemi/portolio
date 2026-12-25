"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Mail,
  Send,
  Smartphone,
} from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "@/components/icons";
import { SpotlightCard } from "@/components/spotlight-card";
import { useLanguage } from "@/components/providers";
import { MARQUEE_STACK, SOCIAL_LINKS } from "@/lib/data";

const SOCIALS = [
  { name: "GitHub", href: SOCIAL_LINKS.github, icon: GithubIcon },
  { name: "LinkedIn", href: SOCIAL_LINKS.linkedin, icon: LinkedinIcon },
  { name: "Email", href: `mailto:${SOCIAL_LINKS.email}`, icon: Mail },
  { name: "Telegram", href: SOCIAL_LINKS.telegram, icon: Send },
  { name: "Instagram", href: SOCIAL_LINKS.instagram, icon: InstagramIcon },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { locale, t } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-16"
    >
      {/* Architectural grid + aurora glow */}
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_25%,black_30%,transparent_100%)]"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: glowY }}
        className="pointer-events-none absolute -top-40 start-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/20 via-violet-500/15 to-emerald-400/15 blur-[110px] dark:from-indigo-500/25 dark:via-violet-500/18 dark:to-emerald-400/12"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Bento Hero Grid */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Primary Editorial Card */}
          <SpotlightCard
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease }}
            className="flex flex-col justify-between rounded-3xl border border-black/8 bg-white/80 p-7 shadow-[0_12px_40px_rgba(0,0,0,0.04)] backdrop-blur-xl sm:p-10 lg:col-span-8 dark:border-white/10 dark:bg-[#0e0e12]/80 dark:shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease }}
                className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/[0.08] px-3.5 py-1 text-xs font-semibold tracking-wide text-indigo-700 dark:border-indigo-400/25 dark:bg-indigo-400/10 dark:text-indigo-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                {t.hero.eyebrow}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease }}
                className="mt-6 text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-6xl lg:text-[62px] lg:leading-[1.04] dark:text-white"
              >
                <span className="block">{t.hero.nameFirst}</span>
                <span className="block bg-gradient-to-r from-indigo-600 via-violet-500 to-emerald-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-emerald-400">
                  {t.hero.nameLast}
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22, ease }}
                className="mt-5 text-lg font-semibold text-zinc-800 sm:text-xl dark:text-zinc-200"
              >
                {t.hero.headline}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28, ease }}
                className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400"
              >
                {t.hero.summary}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease }}
              className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/6 pt-6 dark:border-white/8"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="#apps"
                  className="group inline-flex items-center gap-2 rounded-2xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-500/25 dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400"
                >
                  {t.hero.ctaPrimary}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-2xl border border-black/12 bg-white/70 px-5 py-3 text-sm font-semibold text-zinc-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:text-indigo-600 dark:border-white/12 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
                >
                  {t.hero.ctaSecondary}
                </a>
              </div>

              <div className="flex items-center gap-1.5">
                {SOCIALS.map(({ name, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={
                      href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={name}
                    title={name}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/8 bg-black/[0.02] text-zinc-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:border-indigo-400/40 dark:hover:bg-indigo-400/10 dark:hover:text-indigo-300"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </motion.div>
          </SpotlightCard>

          {/* Right Portrait Column with Scroll Parallax */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
            className="flex flex-col gap-4 lg:col-span-4"
          >
            <div className="group relative flex-1 overflow-hidden rounded-3xl border border-black/8 bg-white p-2 shadow-[0_12px_40px_rgba(0,0,0,0.05)] dark:border-white/10 dark:bg-[#0e0e12] dark:shadow-[0_12px_40px_rgba(0,0,0,0.4)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl lg:h-full lg:min-h-[340px]">
                <Image
                  src="/images/profile.jpg"
                  alt={
                    locale === "en"
                      ? "Amirmahdi Nourkazemi portrait"
                      : "تصویر پروفایل امیرمهدی نورکاظمی"
                  }
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 340px"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />

                {/* Floating chips inside frame */}
                <div className="absolute top-3 end-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/45 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
                  <Download className="h-3.5 w-3.5 text-emerald-400" />
                  {t.hero.badgeTop}
                </div>

                <div className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
                  <Smartphone className="h-3.5 w-3.5 text-indigo-300" />
                  {t.hero.badgeBottom}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bento Metrics Row */}
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          {t.hero.bentoStats.map((stat, idx) => (
            <SpotlightCard
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 + idx * 0.06, ease }}
              className="rounded-2xl border border-black/8 bg-white/75 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-[#0e0e12]/75"
            >
              <p className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-zinc-500 sm:text-sm dark:text-zinc-400">
                {stat.label}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* Smooth Infinite Tech Marquee */}
      <div className="relative mt-14 overflow-hidden border-y border-black/6 bg-white/50 py-4 backdrop-blur-sm [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] dark:border-white/8 dark:bg-white/[0.02]">
        <div className="animate-marquee gap-4">
          {[...MARQUEE_STACK, ...MARQUEE_STACK].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex shrink-0 items-center gap-3 text-sm font-semibold tracking-tight text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            >
              <span>{item}</span>
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-indigo-500/60"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
