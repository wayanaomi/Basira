import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { defaultLocale, isLocale, type Locale } from "./locales";

import en from "../../messages/en.json";
import fr from "../../messages/fr.json";
import zhCN from "../../messages/zh-CN.json";
import ar from "../../messages/ar.json";
import es from "../../messages/es.json";
import pt from "../../messages/pt.json";
import ha from "../../messages/ha.json";
import yo from "../../messages/yo.json";
import ig from "../../messages/ig.json";
import rw from "../../messages/rw.json";

const dictionaries: Record<Locale, Record<string, unknown>> = {
  en,
  fr,
  "zh-CN": zhCN,
  ar,
  es,
  pt,
  ha,
  yo,
  ig,
  rw,
};

function mergeMessages(
  source: Record<string, unknown>,
  translated: Record<string, unknown>,
): Record<string, unknown> {
  const result: Record<string, unknown> = { ...source };

  for (const [key, value] of Object.entries(translated)) {
    const original = result[key];

    if (
      value !== null &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      original !== null &&
      typeof original === "object" &&
      !Array.isArray(original)
    ) {
      result[key] = mergeMessages(
        original as Record<string, unknown>,
        value as Record<string, unknown>,
      );
    } else {
      result[key] = value;
    }
  }

  return result;
}

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get("NEXT_LOCALE")?.value;

  let locale: Locale = cookieLocale && isLocale(cookieLocale)
    ? cookieLocale
    : defaultLocale;

  const session = await auth();

  if (session?.user?.id) {
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { preferredLanguage: true },
    });

    if (user && isLocale(user.preferredLanguage)) {
      locale = user.preferredLanguage;
    }
  }

  return {
    locale,
    messages: mergeMessages(
      dictionaries.en,
      dictionaries[locale],
    ),
  };
});
