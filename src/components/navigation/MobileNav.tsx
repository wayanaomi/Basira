"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { MoreHorizontal, X } from "lucide-react";
import { SignOutButton } from "@/components/navigation/SignOutButton";
import { NAV_ITEMS } from "@/components/navigation/nav-items";

const PRIMARY_HREFS = [
  "/dashboard",
  "/learn",
  "/assessments",
  "/performance",
];

export function MobileNav({ role }: { role: string }) {
  const t = useTranslations("navigation");
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  const availableItems = NAV_ITEMS.filter(
    (item) => !item.adminOnly || role === "ADMIN",
  );

  const primaryItems = availableItems.filter((item) =>
    PRIMARY_HREFS.includes(item.href),
  );

  const moreItems = availableItems.filter(
    (item) => !PRIMARY_HREFS.includes(item.href),
  );

  const isActive = (href: string) =>
    pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));

  const moreIsActive = moreItems.some((item) => isActive(item.href));

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-paper/95 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] backdrop-blur-xl md:hidden"
    >
      {moreOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 bottom-0 z-[-1] bg-black/30"
            onClick={() => setMoreOpen(false)}
          />

          <div className="absolute bottom-full right-3 left-3 mb-3 overflow-hidden rounded-2xl border border-ink/10 bg-paper p-3 shadow-2xl">
            <div className="mb-2 flex items-center justify-between px-2 py-1">
              <p className="text-sm font-bold text-ink">More</p>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label="Close menu"
                className="rounded-full p-2 text-ink/60 transition hover:bg-ink/5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-2">
                {moreItems.map((item) => {
                  const active = isActive(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMoreOpen(false)}
                      className={`flex min-h-12 items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                        active
                          ? "bg-indigo/10 text-indigo"
                          : "text-ink/70 hover:bg-ink/5"
                      }`}
                    >
                      <item.icon className="h-5 w-5 shrink-0" />
                      <span className="truncate">{t(item.labelKey)}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-3 border-t border-ink/10 pt-3">
                <SignOutButton
                  label={t("logout")}
                  className="flex min-h-12 w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-alert transition hover:bg-alert/5"
                />
              </div>
            </div>
          </div>
        </>
      )}

      <div className="flex items-stretch justify-around px-1 pt-2 pb-[env(safe-area-inset-bottom)]">
        {primaryItems.map((item) => {
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMoreOpen(false)}
              aria-current={active ? "page" : undefined}
              className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-[10px] font-semibold transition ${
                active ? "text-indigo" : "text-ink/50 hover:text-ink"
              }`}
            >
              <item.icon
                className={`h-5 w-5 ${active ? "stroke-[2.5]" : ""}`}
              />
              <span className="max-w-full truncate">
                {t(item.labelKey)}
              </span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => setMoreOpen((open) => !open)}
          aria-expanded={moreOpen}
          aria-label="More navigation options"
          className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-[10px] font-semibold transition ${
            moreOpen || moreIsActive
              ? "text-indigo"
              : "text-ink/50 hover:text-ink"
          }`}
        >
          {moreOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <MoreHorizontal className="h-5 w-5" />
          )}
          <span>More</span>
        </button>
      </div>
    </nav>
  );
}
