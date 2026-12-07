"use server";

import bcrypt from "bcryptjs";
import { getTranslations } from "next-intl/server";

import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validations/auth";
import { signIn } from "@/auth";

export interface AuthActionState {
  error?: string;
  fieldErrors?: Record<string, string>;
}

type AuthErrorKey =
  | "emailInvalid"
  | "passwordRequired"
  | "nameRequired"
  | "usernameMin"
  | "usernameMax"
  | "usernameFormat"
  | "passwordMin"
  | "passwordMax";

const validationMessageKeys = new Set<AuthErrorKey>([
  "emailInvalid",
  "passwordRequired",
  "nameRequired",
  "usernameMin",
  "usernameMax",
  "usernameFormat",
  "passwordMin",
  "passwordMax",
]);

export async function registerAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const t = await getTranslations("auth");

  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    username: formData.get("username"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};

    for (const issue of parsed.error.issues) {
      const message = issue.message;

      fieldErrors[String(issue.path[0])] = validationMessageKeys.has(
        message as AuthErrorKey,
      )
        ? t(message as AuthErrorKey)
        : message;
    }

    return { fieldErrors };
  }

  const { name, username, email, password } = parsed.data;

  const existingEmail = await prisma.user.findUnique({
    where: { email },
  });

  if (existingEmail) {
    return {
      fieldErrors: {
        email: t("emailExists"),
      },
    };
  }

  const existingUsername = await prisma.user.findUnique({
    where: { username },
  });

  if (existingUsername) {
    return {
      fieldErrors: {
        username: t("usernameTaken"),
      },
    };
  }

  const passwordHash = await bcrypt.hash(password, 10);

  try {
    await prisma.user.create({
      data: {
        name,
        username,
        email,
        passwordHash,
        role: "STUDENT",
      },
    });
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return {
        fieldErrors: {
          username: t("usernameTaken"),
        },
      };
    }

    throw error;
  }

  await signIn("credentials", {
    email,
    password,
    redirectTo: "/onboarding",
  });

  return {};
}

export async function loginAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const t = await getTranslations("auth");

  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/dashboard",
    });
  } catch (error) {
    if (error && typeof error === "object" && "type" in error) {
      return { error: t("loginFailed") };
    }

    throw error;
  }

  return {};
}
