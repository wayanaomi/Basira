"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { isLocale } from "@/i18n/locales";

export async function updateSettings(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const dailyGoalMinutes = Number(formData.get("dailyGoalMinutes") ?? 10);
  const targetScore = String(formData.get("targetScore") ?? "").trim() || null;

  await prisma.studentProfile.update({
    where: { userId: session.user.id },
    data: { dailyGoalMinutes, targetScore },
  });

  redirect("/settings");
}

export async function updateLanguage(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const language = String(formData.get("language") ?? "");

  if (!isLocale(language)) {
    throw new Error("Unsupported language selection.");
  }

  await prisma.user.update({
    where: { id: session.user.id },
    data: { preferredLanguage: language },
  });

  const cookieStore = await cookies();
  cookieStore.set("NEXT_LOCALE", language, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });

  redirect("/settings");
}
