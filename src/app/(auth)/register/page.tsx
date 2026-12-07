"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { registerAction, type AuthActionState } from "@/lib/actions/auth";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/brand/Logo";
import { Sage } from "@/components/brand/Mascots";

const initialState: AuthActionState = {};

export default function RegisterPage() {
  const t = useTranslations("auth");
  const [state, formAction, pending] = useActionState(registerAction, initialState);

  return (
    <div className="flex min-h-screen items-center justify-center bg-mist px-4 py-12">
      <div className="grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl bg-paper shadow-xl md:grid-cols-2">
        <div className="flex flex-col justify-between bg-indigo p-10 text-paper">
          <Link href="/">
            <Logo tone="light" />
          </Link>
          <div className="flex flex-col items-start gap-4">
            <Sage className="h-28 w-28" />
            <p className="font-display text-2xl leading-snug">
              {t("tagline")}
            </p>
          </div>
          <p className="text-xs text-paper/50">
            {t("freeToStart")}
          </p>
        </div>

        <form action={formAction} className="flex flex-col gap-4 p-10">
          <h1 className="font-display text-2xl font-semibold text-indigo">
            {t("startStreak")}
          </h1>
          <p className="text-sm text-ink/60">
            {t("alreadyAccount")}{" "}
            <Link href="/login" className="font-medium text-indigo underline underline-offset-2">
              {t("logIn")}
            </Link>
          </p>

          <Field label={t("nameLabel")} name="name" error={state.fieldErrors?.name}>
            <input
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Lex"
              className="input"
            />
          </Field>

          <Field label={t("username")} name="username" error={state.fieldErrors?.username}>
            <input
              name="username"
              type="text"
              autoComplete="username"
              placeholder="lexxy"
              className="input"
            />
          </Field>

          <Field label={t("email")} name="email" error={state.fieldErrors?.email}>
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="lex@email.com"
              className="input"
            />
          </Field>

          <Field label={t("password")} name="password" error={state.fieldErrors?.password}>
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder={t("passwordHint")}
              className="input"
            />
          </Field>

          {state.error && <p className="text-sm text-alert">{state.error}</p>}

          <Button type="submit" size="lg" disabled={pending} className="mt-2">
            {pending ? t("creatingPath") : t("startStreak")}
          </Button>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  error,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={name} className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium text-ink/80">{label}</span>
      {children}
      {error && <span className="text-xs text-alert">{error}</span>}
    </label>
  );
}
