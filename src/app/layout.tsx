import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";

import { rtlLocales, type Locale } from "@/i18n/locales";
import { ServiceWorkerRegistration } from "@/components/pwa/ServiceWorkerRegistration";

import "./globals.css";

export const metadata: Metadata = {
  title: "Basira — Turn exam anxiety into exam readiness",
  description:
    "Basira turns exam preparation into a daily learning journey — one lesson, one question, one insight at a time.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Basira",
  },
  icons: {
    apple: "/icons/apple-touch-icon.png",
  },
};

export default async function RootLayout({
  children,
}: LayoutProps<"/">) {
  const locale = await getLocale();
  const messages = await getMessages();

  const direction = rtlLocales.includes(locale as Locale)
    ? "rtl"
    : "ltr";

  return (
    <html
      lang={locale}
      dir={direction}
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-mist text-ink font-body">
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (() => {
                try {
                  const theme = localStorage.getItem("basira-theme");

                  const useDark =
                    theme === "dark" ||
                    (!theme &&
                      window.matchMedia("(prefers-color-scheme: dark)").matches);

                  document.documentElement.classList.toggle("dark", useDark);
                } catch {}
              })();
            `,
          }}
        />

        <NextIntlClientProvider
          locale={locale}
          messages={messages}
        >
          {children}
                  <ServiceWorkerRegistration />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
