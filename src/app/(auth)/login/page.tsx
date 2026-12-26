"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { loginAction, type AuthActionState } from "@/lib/actions/auth";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/brand/Logo";

const initialState: AuthActionState = {};

export default function LoginPage() {
  const t = useTranslations("auth");
  const [state, formAction, pending] = useActionState(loginAction, initialState);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-mist px-4 py-12">
      <div className="w-full max-w-sm rounded-3xl bg-paper p-10 shadow-xl">
        <Link href="/">
          <Logo className="mb-8" />
        </Link>
        <h1 className="font-display text-2xl font-semibold text-indigo">{t("welcomeBack")}</h1>

        <form action={formAction} className="mt-6 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-ink/80">{t("email")}</span>
            <input name="email" type="email" autoComplete="email" required className="input" />
          </label>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-ink/80">{t("password")}</span>
            <div className="relative">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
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
          </label>

          {state.error && <p className="text-sm text-alert">{state.error}</p>}

          <Button type="submit" size="lg" disabled={pending} className="mt-2">
            {pending ? t("signingIn") : t("logIn")}
          </Button>
          <p className="mt-1 text-xs text-center text-ink/60">
            {t("newHere")}{" "}
            <Link href="/register" className="font-semibold text-indigo underline underline-offset-2">
              {t("startStreak")}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
