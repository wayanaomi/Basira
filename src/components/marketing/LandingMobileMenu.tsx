"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";
import { LanguageSwitcher } from "@/components/marketing/LanguageSwitcher";
import { ThemeToggle } from "@/components/marketing/ThemeToggle";
import type { Locale } from "@/i18n/locales";

interface Props {
  currentLocale: Locale;
  labels: {
    method: string;
    practice: string;
    exams: string;
    faq: string;
    login: string;
    start: string;
  };
}

export function LandingMobileMenu({ currentLocale, labels }: Props) {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#method", label: labels.method },
    { href: "#practice", label: labels.practice },
    { href: "#exams", label: labels.exams },
    { href: "#faq", label: labels.faq },
  ];

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        className="grid h-11 w-11 place-items-center border border-paper/15 text-ink transition hover:border-gold"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full border-b border-paper/10 bg-background/98 px-5 pb-6 pt-4 shadow-2xl backdrop-blur-xl">
          <nav aria-label="Mobile main navigation" className="flex flex-col">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-paper/10 py-4 text-base font-semibold text-ink transition hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex items-center justify-between gap-3">
            <LanguageSwitcher currentLocale={currentLocale} />
            <ThemeToggle />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-center border border-paper/20 px-4 text-sm font-semibold text-ink"
            >
              {labels.login}
            </Link>

            <Link
              href="/register"
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-center gap-2 bg-gold px-4 text-sm font-bold text-ink"
            >
              {labels.start}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
