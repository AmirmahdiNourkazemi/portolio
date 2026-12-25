import type { Metadata } from "next";
import { ForceLocale } from "@/components/force-locale";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import {
  AboutSection,
  AppsSection,
  ContactSection,
  ExperienceSection,
  Footer,
  OpenSourceSection,
  SkillsSection,
} from "@/components/sections";
import { SITE_URL } from "@/lib/data";

export const metadata: Metadata = {
  title: {
    absolute:
      "امیرمهدی نورکاظمی | توسعه‌دهنده اندروید و فلاتر — Amirmahdi Nourkazemi",
  },
  description:
    "امیرمهدی نورکاظمی — مهندس نرم‌افزار موبایل، توسعه‌دهنده اندروید و فلاتر با بیش از ۴ سال تجربه و ۱۱+ اپلیکیشن و بازی منتشرشده با بیش از ۵۰۰ هزار نصب.",
  alternates: {
    canonical: `${SITE_URL}/fa`,
    languages: {
      en: SITE_URL,
      fa: `${SITE_URL}/fa`,
      "x-default": SITE_URL,
    },
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    alternateLocale: ["en_US"],
    url: `${SITE_URL}/fa`,
    siteName: "امیرمهدی نورکاظمی",
    title: "امیرمهدی نورکاظمی | توسعه‌دهنده اندروید و فلاتر",
    description:
      "مهندس نرم‌افزار موبایل، توسعه‌دهنده اندروید و فلاتر — ۱۱+ اپ و بازی منتشرشده با بیش از ۵۰۰ هزار نصب.",
    images: [
      {
        url: "/images/profile.jpg",
        width: 800,
        height: 800,
        alt: "امیرمهدی نورکاظمی — توسعه‌دهنده اندروید و فلاتر",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "امیرمهدی نورکاظمی | توسعه‌دهنده اندروید و فلاتر",
    description:
      "توسعه‌دهنده اندروید و فلاتر · ۱۱+ اپلیکیشن و بازی منتشرشده · بیش از ۵۰۰ هزار نصب.",
    images: ["/images/profile.jpg"],
  },
};

export default function PersianHome() {
  return (
    <>
      <ForceLocale locale="fa" />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <AppsSection />
        <OpenSourceSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
