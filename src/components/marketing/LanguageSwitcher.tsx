"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Globe, ChevronDown } from "lucide-react";

import { locales, localeNames, type Locale } from "@/i18n/locales";
import { setPublicLanguage } from "@/lib/actions/public-language";

interface LanguageSwitcherProps {
  currentLocale: Locale;
}

export function LanguageSwitcher({
  currentLocale,
}: LanguageSwitcherProps) {
  const router = useRouter();
  const [selected, setSelected] = useState(currentLocale);
  const [isPending, startTransition] = useTransition();

  function handleChange(language: string) {
    if (!locales.includes(language as Locale)) return;

    const nextLocale = language as Locale;
    setSelected(nextLocale);

    startTransition(async () => {
      await setPublicLanguage(nextLocale);
      router.refresh();
    });
  }

  return (
    <label className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/10 bg-paper px-3 text-sm font-medium text-ink shadow-sm">
      <Globe className="h-4 w-4 shrink-0" />
      <select
        aria-label="Choose language"
        value={selected}
        disabled={isPending}
        onChange={(event) => handleChange(event.target.value)}
        className="max-w-[105px] cursor-pointer appearance-none bg-transparent outline-none disabled:opacity-60"
      >
        {locales.map((locale) => (
          <option key={locale} value={locale}>
            {localeNames[locale]}
          </option>
        ))}
      </select>
      <ChevronDown className="h-3.5 w-3.5 shrink-0" />
    </label>
  );
}
