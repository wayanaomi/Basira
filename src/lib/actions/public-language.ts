"use server";

import { cookies } from "next/headers";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { isLocale } from "@/i18n/locales";

export async function setPublicLanguage(language: string) {
  if (!isLocale(language)) {
    throw new Error("Unsupported language selection.");
  }

  const cookieStore = await cookies();

  cookieStore.set("NEXT_LOCALE", language, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });

  const session = await auth();

  if (session?.user?.id) {
    await prisma.user.update({
      where: { id: session.user.id },
      data: { preferredLanguage: language },
    });
  }
}
