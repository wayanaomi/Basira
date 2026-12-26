"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { registerAction, type AuthActionState } from "@/lib/actions/auth";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/brand/Logo";
import { Sage } from "@/components/brand/Mascots";

const initialState: AuthActionState = {};

export default function RegisterPage() {
  const t = useTranslations("auth");
  const [state, formAction, pending] = useActionState(registerAction, initialState);
  const [showPassword, setShowPassword] = useState(false);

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
            <div className="relative">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder={t("passwordHint")}
                className="input pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="absolute inset-y-0 right-3 flex items-center text-gray-600 transition hover:text-indigo"
              >
                {showPassword ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
              </button>
            </div>
          </Field>

          {state.error && <p className="text-sm text-alert">{state.error}</p>}

          <Button type="submit" size="lg" disabled={pending} className="mt-2">
            {pending ? t("creatingPath") : t("startStreak")}
          </Button>
          <p className="mt-1 text-xs text-center text-ink/60">
            {t("alreadyAccount")}{" "}
            <Link href="/login" className="font-semibold text-indigo underline underline-offset-2">
              {t("logIn")}
            </Link>
          </p>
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
    <div className="flex flex-col gap-1.5 text-sm">
      <label htmlFor={name} className="font-medium text-ink/80">{label}</label>
      {children}
      {error && <span className="text-xs text-alert">{error}</span>}
    </div>
  );
}
