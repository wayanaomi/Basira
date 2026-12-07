import { auth } from "@/auth";
import { getTranslations } from "next-intl/server";
import { prisma } from "@/lib/prisma";
import { updateSettings, updateLanguage } from "@/lib/actions/settings";
import { DAILY_GOAL_OPTIONS } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { SignOutButton } from "@/components/navigation/SignOutButton";
import { locales, localeNames } from "@/i18n/locales";

export default async function SettingsPage() {
  const t = await getTranslations("settings");
  const session = await auth();
  const userId = session!.user.id;

  const [profile, user] = await Promise.all([
    prisma.studentProfile.findUnique({
      where: { userId },
      include: { exam: true },
    }),
    prisma.user.findUnique({
      where: { id: userId },
      select: { preferredLanguage: true },
    }),
  ]);

  return (
    <div className="mx-auto max-w-lg px-6 py-8">
      <h1 className="font-display text-2xl font-semibold text-indigo">{t("title")}</h1>

      <form action={updateLanguage} className="mt-6 flex flex-col gap-4 rounded-3xl bg-paper p-6">
        <div>
          <p className="text-sm font-medium text-ink/80">{t("languagePreference")}</p>
          <p className="mt-1 text-xs text-ink/50">
            {t("languageDescription")}
          </p>
        </div>

        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-ink/80">{t("displayLanguage")}</span>
          <select
            name="language"
            defaultValue={user?.preferredLanguage ?? "en"}
            className="input"
          >
            {locales.map((locale) => (
              <option key={locale} value={locale}>
                {localeNames[locale]}
              </option>
            ))}
          </select>
        </label>

        <Button type="submit" className="self-start">
          {t("saveLanguage")}
        </Button>
      </form>

      <form action={updateSettings} className="mt-6 flex flex-col gap-5 rounded-3xl bg-paper p-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-ink/50">{t("exam")}</p>
          <p className="mt-1 text-sm text-ink/80">{profile?.exam?.name ?? t("notSet")}</p>
        </div>

        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-ink/80">{t("dailyGoalMinutes")}</span>
          <select name="dailyGoalMinutes" defaultValue={profile?.dailyGoalMinutes ?? 10} className="input">
            {DAILY_GOAL_OPTIONS.map((m) => (
              <option key={m} value={m}>
                {m} {t("minutes")}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-ink/80">{t("targetScoreBand")}</span>
          <input
            name="targetScore"
            defaultValue={profile?.targetScore ?? ""}
            className="input"
            placeholder={t("targetPlaceholder")}
          />
        </label>

        <Button type="submit" className="self-start">
          {t("saveChanges")}
        </Button>
      </form>

      <div className="mt-6 rounded-3xl bg-paper p-6">
        <p className="text-sm font-medium text-ink/80">{t("account")}</p>
        <p className="mt-1 text-xs text-ink/50">{session!.user.email}</p>
        <SignOutButton label={t("signOut")} className="mt-4 text-sm font-medium text-alert" />
      </div>
    </div>
  );
}
