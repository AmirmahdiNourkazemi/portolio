"use client";

import { useEffect } from "react";
import { useLanguage } from "@/components/providers";
import type { Locale } from "@/lib/data";

export function ForceLocale({ locale }: { locale: Locale }) {
  const { setLocale } = useLanguage();

  useEffect(() => {
    setLocale(locale);
  }, [locale, setLocale]);

  return null;
}
