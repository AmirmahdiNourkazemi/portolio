import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Vazirmatn } from "next/font/google";
import { Providers } from "@/components/providers";
import { StructuredData } from "@/components/structured-data";
import { SITE_URL } from "@/lib/data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#090d16" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Amirmahdi Nourkazemi | Android & Flutter Developer — امیرمهدی نورکاظمی",
    template: "%s | Amirmahdi Nourkazemi",
  },
  description:
    "Amirmahdi Nourkazemi (امیرمهدی نورکاظمی) — Mobile Software Engineer, Android Developer & Flutter Developer. 4+ years building scalable apps with Kotlin, Jetpack Compose, and Flutter. 11+ shipped apps & 500K+ installs.",
  keywords: [
    "Amirmahdi Nourkazemi",
    "AmirMahdi Nourkazemi",
    "امیرمهدی نورکاظمی",
    "امیر مهدی نورکاظمی",
    "Android Developer",
    "Flutter Developer",
    "Mobile Software Engineer",
    "Kotlin Developer",
    "Jetpack Compose",
    "Dart",
    "Clean Architecture",
    "BLoC",
    "Flutter Flame",
    "توسعه‌دهنده اندروید",
    "برنامه‌نویس اندروید",
    "توسعه‌دهنده فلاتر",
    "برنامه‌نویس فلاتر",
    "مهندس نرم‌افزار موبایل",
    "توسعه اپلیکیشن موبایل",
    "کاتلین",
    "جت‌پک کامپوز",
  ],
  authors: [{ name: "Amirmahdi Nourkazemi", url: SITE_URL }],
  creator: "Amirmahdi Nourkazemi",
  alternates: {
    canonical: SITE_URL,
    languages: {
      en: SITE_URL,
      fa: `${SITE_URL}/fa`,
      "x-default": SITE_URL,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["fa_IR"],
    url: SITE_URL,
    siteName: "Amirmahdi Nourkazemi",
    title:
      "Amirmahdi Nourkazemi | Android & Flutter Developer — امیرمهدی نورکاظمی",
    description:
      "Mobile Software Engineer, Android & Flutter Developer with 11+ shipped apps & games reaching 500K+ installs.",
    images: [
      {
        url: "/images/profile.jpg",
        width: 800,
        height: 800,
        alt: "Amirmahdi Nourkazemi — Android & Flutter Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Amirmahdi Nourkazemi | Android & Flutter Developer",
    description:
      "Android & Flutter Developer · 11+ shipped apps & games · 500K+ installs.",
    images: ["/images/profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${vazirmatn.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#faf9f6] text-[#111113] dark:bg-[#070709] dark:text-[#f4f4f5] transition-colors duration-300 selection:bg-indigo-500/25 selection:text-indigo-700 dark:selection:text-indigo-200">
        <StructuredData />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
