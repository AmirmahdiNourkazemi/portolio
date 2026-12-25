"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Copy,
  ExternalLink,
  Mail,
  Package,
  Send,
  Star,
} from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "@/components/icons";
import { SpotlightCard } from "@/components/spotlight-card";
import { useLanguage } from "@/components/providers";
import {
  EXPERIENCE,
  OPEN_SOURCE,
  PRODUCTION_APPS,
  SKILL_GROUPS,
  SOCIAL_LINKS,
} from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease }}
      className="mb-10 max-w-2xl"
    >
      <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
        <span className="h-px w-5 bg-indigo-500/60" />
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        subtitle={t.about.body}
      />

      <div className="grid gap-4 md:grid-cols-3">
        {t.about.cards.map((card, i) => (
          <SpotlightCard
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: i * 0.08, ease }}
            whileHover={{ y: -4 }}
            className="rounded-3xl border border-black/8 bg-white/80 p-7 shadow-sm backdrop-blur-xl transition-shadow hover:shadow-xl dark:border-white/10 dark:bg-[#0e0e12]/80"
          >
            <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
              {card.index}
            </span>
            <h3 className="mt-4 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {card.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {card.text}
            </p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}

export function ExperienceSection() {
  const { locale, t } = useLanguage();
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCE[0].id);

  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow={t.experience.eyebrow}
        title={t.experience.title}
      />

      <div className="overflow-hidden rounded-3xl border border-black/8 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#0e0e12]/80">
        {EXPERIENCE.map((item, idx) => {
          const isOpen = expandedId === item.id;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease }}
              className={`${
                idx !== 0 ? "border-t border-black/6 dark:border-white/8" : ""
              }`}
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? "" : item.id)}
                className="group flex w-full flex-col gap-3 p-6 text-start transition-colors hover:bg-black/[0.015] sm:flex-row sm:items-center sm:justify-between sm:p-7 dark:hover:bg-white/[0.02]"
              >
                <div className="flex items-start gap-4 sm:items-center">
                  <span className="mt-1 font-mono text-xs font-semibold text-zinc-400 sm:mt-0">
                    {item.index}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-zinc-950 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                      {item.company}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                      {item.role[locale]}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 ps-8 sm:ps-0">
                  <span className="rounded-full border border-black/8 bg-black/[0.02] px-3 py-1 font-mono text-xs font-medium text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                    {item.period[locale]}
                  </span>
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full border border-black/8 text-zinc-500 transition-transform duration-300 dark:border-white/10 dark:text-zinc-400 ${
                      isOpen ? "rotate-180 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" : ""
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-black/5 px-6 pb-7 pt-5 sm:ps-[68px] sm:pe-7 dark:border-white/5">
                      <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        {item.summary[locale]}
                      </p>

                      <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {item.highlights[locale].map((bullet) => (
                          <li key={bullet} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {item.tech.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-black/8 bg-black/[0.02] px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

type AppFilter = "all" | "kotlin" | "flutter";

export function AppsSection() {
  const { locale, t } = useLanguage();
  const [filter, setFilter] = useState<AppFilter>("all");

  const filtered =
    filter === "all"
      ? PRODUCTION_APPS
      : PRODUCTION_APPS.filter((app) => app.category === filter);

  const filterOptions: { id: AppFilter; label: string }[] = [
    { id: "all", label: t.apps.filters.all },
    { id: "kotlin", label: t.apps.filters.kotlin },
    { id: "flutter", label: t.apps.filters.flutter },
  ];

  return (
    <section
      id="apps"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow={t.apps.eyebrow}
          title={t.apps.title}
          subtitle={t.apps.subtitle}
        />

        <div className="mb-10 inline-flex w-fit rounded-2xl border border-black/8 bg-white/80 p-1 backdrop-blur-xl dark:border-white/10 dark:bg-[#0e0e12]/80">
          {filterOptions.map((opt) => {
            const active = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`relative rounded-xl px-4 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "text-white dark:text-zinc-950"
                    : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="apps-filter-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-zinc-950 dark:bg-white"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((app) => (
            <motion.div
              layout
              key={app.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.93 }}
              transition={{ duration: 0.3, ease }}
            >
              <SpotlightCard
                whileHover={{ y: -5 }}
                className="group flex h-full flex-col justify-between rounded-3xl border border-black/8 bg-white/85 p-6 shadow-sm backdrop-blur-xl transition-shadow hover:shadow-xl dark:border-white/10 dark:bg-[#0e0e12]/85"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    {/* Visual App Header with real Play Store icon */}
                    <div
                      className={`mb-5 flex items-center justify-between rounded-2xl bg-gradient-to-br ${app.gradient} border border-black/5 p-4 dark:border-white/5`}
                    >
                      <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:rotate-1 dark:border-white/15">
                        <Image
                          src={app.image}
                          alt={app.name[locale]}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-zinc-700 shadow-xs dark:bg-black/40 dark:text-zinc-200">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {app.statusLabel[locale]}
                      </span>
                    </div>

                    <p className="font-mono text-[11px] font-semibold tracking-wide text-indigo-600 uppercase dark:text-indigo-400">
                      {app.platformLabel[locale]}
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                      {app.name[locale]}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {app.tagline[locale]}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {app.description[locale]}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {app.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-md border border-black/6 bg-black/[0.02] px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:border-white/8 dark:bg-white/[0.04] dark:text-zinc-300"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-black/6 pt-4 dark:border-white/8">
                    {app.playStoreUrl && (
                      <a
                        href={app.playStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        {t.apps.playStore}
                      </a>
                    )}
                    {app.websiteUrl && (
                      <a
                        href={app.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        {locale === "en" ? "Website" : "وب‌سایت"}
                      </a>
                    )}
                    {app.myketUrl && (
                      <a
                        href={app.myketUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          app.websiteUrl
                            ? "inline-flex items-center gap-1.5 rounded-xl border border-black/10 px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-indigo-500/40 hover:text-indigo-600 dark:border-white/10 dark:text-zinc-300 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
                            : "inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400"
                        }
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        {locale === "en" ? "Myket" : "مایکت"}
                      </a>
                    )}
                    {app.bazaarUrl && (
                      <a
                        href={app.bazaarUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-indigo-500/40 hover:text-indigo-600 dark:border-white/10 dark:text-zinc-300 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        {locale === "en" ? "Cafe Bazaar" : "بازار"}
                      </a>
                    )}
                    {app.githubUrl && (
                      <a
                        href={app.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-indigo-500/40 hover:text-indigo-600 dark:border-white/10 dark:text-zinc-300 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        {t.apps.source}
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

export function OpenSourceSection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="open-source"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow={t.openSource.eyebrow}
        title={t.openSource.title}
        subtitle={t.openSource.subtitle}
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {OPEN_SOURCE.map((repo, i) => (
          <SpotlightCard
            key={repo.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: i * 0.05, ease }}
            whileHover={{ y: -4 }}
            className="group rounded-3xl border border-black/8 bg-white/80 p-6 shadow-sm backdrop-blur-xl transition-shadow hover:shadow-xl dark:border-white/10 dark:bg-[#0e0e12]/80"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {repo.pubDevUrl ? (
                      <Package className="h-3.5 w-3.5" />
                    ) : (
                      <Code2 className="h-3.5 w-3.5" />
                    )}
                    {repo.kind[locale]}
                  </span>
                  {typeof repo.stars === "number" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
                      <Star className="h-3 w-3 fill-current" />
                      {repo.stars}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 break-all font-mono text-base font-bold text-zinc-950 dark:text-white">
                  {repo.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {repo.description[locale]}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-black/6 pt-4 dark:border-white/8">
                <div className="flex flex-wrap gap-1.5">
                  {repo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-black/[0.04] px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:bg-white/[0.06] dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {repo.pubDevUrl && (
                    <a
                      href={repo.pubDevUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                    >
                      {t.openSource.viewPackage}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  <a
                    href={repo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-700 hover:text-indigo-600 dark:text-zinc-300 dark:hover:text-indigo-400"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    {t.openSource.viewCode}
                  </a>
                </div>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}

export function SkillsSection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading eyebrow={t.skills.eyebrow} title={t.skills.title} />

      <div className="grid gap-4 md:grid-cols-2">
        {SKILL_GROUPS.map((group, idx) => (
          <SpotlightCard
            key={group.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.06, ease }}
            className="rounded-3xl border border-black/8 bg-white/80 p-7 backdrop-blur-xl dark:border-white/10 dark:bg-[#0e0e12]/80"
          >
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                {group.title[locale]}
              </h3>
              <span className="text-xs font-medium text-zinc-400">
                {group.caption[locale]}
              </span>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="cursor-default rounded-xl border border-black/8 bg-black/[0.02] px-3 py-1.5 text-xs font-medium text-zinc-700 transition-all hover:-translate-y-0.5 hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-indigo-400/40 dark:hover:bg-indigo-400/10 dark:hover:text-indigo-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}

export function ContactSection() {
  const { locale, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${SOCIAL_LINKS.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = name.trim()
      ? locale === "en"
        ? `Portfolio inquiry from ${name.trim()}`
        : `پیام از سایت پورتفولیو — ${name.trim()}`
      : locale === "en"
        ? "Hello from your portfolio"
        : "سلام از سایت پورتفولیو";

    const lines: string[] = [];
    if (name.trim()) lines.push(`Name: ${name.trim()}`);
    if (senderEmail.trim()) lines.push(`Email: ${senderEmail.trim()}`);
    if (message.trim()) {
      if (lines.length > 0) lines.push("");
      lines.push(message.trim());
    }

    const params = new URLSearchParams();
    params.set("subject", subject);
    if (lines.length > 0) params.set("body", lines.join("\n"));

    window.location.href = `mailto:${SOCIAL_LINKS.email}?${params.toString().replace(/\+/g, "%20")}`;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-24 pt-12 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease }}
        className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0c0c10] p-8 text-white shadow-2xl sm:p-12 lg:p-14"
      >
        {/* Subtle aurora backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-24 -top-24 h-80 w-80 rounded-full bg-indigo-500/25 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -start-24 h-80 w-80 rounded-full bg-emerald-500/20 blur-[100px]"
        />

        <div className="relative grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left info & socials */}
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-indigo-400 uppercase">
              <span className="h-px w-5 bg-indigo-400/60" />
              {t.contact.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
              {t.contact.title}
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-zinc-400">
              {t.contact.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/[0.12]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    {t.contact.copied}
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    {t.contact.copyEmail}
                  </>
                )}
              </button>
              <span className="font-mono text-xs text-zinc-400">
                {SOCIAL_LINKS.email}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-all hover:border-indigo-400/50 hover:text-white"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                LinkedIn
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-all hover:border-indigo-400/50 hover:text-white"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                GitHub
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={SOCIAL_LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-all hover:border-indigo-400/50 hover:text-white"
              >
                <Send className="h-3.5 w-3.5" />
                @Amnk80
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-all hover:border-indigo-400/50 hover:text-white"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                @amirfluts
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
            </div>
          </div>

          {/* Right frontend mailto form (all fields optional) */}
          <form
            onSubmit={handleSubmit}
            className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md sm:p-6 lg:col-span-6"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.contact.formNamePlaceholder}
                className="w-full rounded-xl border border-white/10 bg-black/35 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-indigo-400/70"
              />
              <input
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder={t.contact.formEmailPlaceholder}
                className="w-full rounded-xl border border-white/10 bg-black/35 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-indigo-400/70"
              />
            </div>

            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.contact.formMessagePlaceholder}
              className="w-full resize-none rounded-xl border border-white/10 bg-black/35 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-indigo-400/70"
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-all hover:-translate-y-0.5 hover:bg-indigo-400 hover:shadow-lg hover:shadow-indigo-500/25"
              >
                <Mail className="h-4 w-4" />
                {t.contact.formSubmit}
              </button>

              {sent && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                  <Check className="h-3.5 w-3.5" />
                  {t.contact.formSentHint}
                </span>
              )}
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
}

export function Footer() {
  const { locale, t } = useLanguage();

  const navLinks = [
    { href: "#about", label: t.nav.about },
    { href: "#experience", label: t.nav.experience },
    { href: "#apps", label: t.nav.apps },
    { href: "#open-source", label: t.nav.openSource },
    { href: "#skills", label: t.nav.skills },
    { href: "#contact", label: t.nav.contact },
  ];

  const socials = [
    { name: "GitHub", href: SOCIAL_LINKS.github, icon: GithubIcon },
    { name: "LinkedIn", href: SOCIAL_LINKS.linkedin, icon: LinkedinIcon },
    { name: "Email", href: `mailto:${SOCIAL_LINKS.email}`, icon: Mail },
    { name: "Telegram", href: SOCIAL_LINKS.telegram, icon: Send },
    { name: "Instagram", href: SOCIAL_LINKS.instagram, icon: InstagramIcon },
  ];

  return (
    <footer className="relative mt-auto border-t border-black/8 bg-white/60 backdrop-blur-xl dark:border-white/10 dark:bg-[#09090d]/80">
      {/* Subtle accent top hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <a href="#top" className="group inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-950 font-mono text-xs font-bold text-white transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105 dark:bg-white dark:text-zinc-950">
                AN
              </span>
              <div>
                <p className="text-sm font-bold tracking-tight text-zinc-950 dark:text-white">
                  {locale === "en" ? "Amirmahdi Nourkazemi" : "امیرمهدی نورکاظمی"}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {t.hero.eyebrow}
                </p>
              </div>
            </a>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t.hero.headline}
            </p>

            <div className="mt-5 flex items-center gap-2">
              {socials.map(({ name, href, icon: Icon }) => (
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
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-black/8 bg-black/[0.02] text-zinc-600 transition-all hover:-translate-y-0.5 hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400 dark:hover:border-indigo-400/40 dark:hover:bg-indigo-400/10 dark:hover:text-indigo-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] font-semibold tracking-widest text-zinc-400 uppercase">
              {locale === "en" ? "Navigation" : "دسترسی سریع"}
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-zinc-600 transition-colors hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Open source & back to top */}
          <div className="flex flex-col justify-between gap-6 md:col-span-3 md:items-end">
            <div className="md:text-end">
              <p className="font-mono text-[11px] font-semibold tracking-widest text-zinc-400 uppercase">
                {locale === "en" ? "Packages" : "پکیج‌ها"}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={SOCIAL_LINKS.pubDevNumeric}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-zinc-600 transition-colors hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
                  >
                    numeric_selector
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.pubDevNav}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-zinc-600 transition-colors hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
                  >
                    animated_botton_navigation
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                </li>
              </ul>
            </div>

            <a
              href="#top"
              className="group inline-flex w-fit items-center gap-2 rounded-xl border border-black/10 bg-black/[0.02] px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-all hover:-translate-y-0.5 hover:border-indigo-500/40 hover:text-indigo-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
            >
              <span>{locale === "en" ? "Back to top" : "بازگشت به بالا"}</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-black/6 pt-6 text-xs text-zinc-500 sm:flex-row dark:border-white/8 dark:text-zinc-500">
          <p>
            © 2026{" "}
            {locale === "en" ? "Amirmahdi Nourkazemi" : "امیرمهدی نورکاظمی"}.{" "}
            {t.footer.rights}
          </p>
          <p className="font-mono text-[11px]">{t.footer.built}</p>
        </div>
      </div>
    </footer>
  );
}
