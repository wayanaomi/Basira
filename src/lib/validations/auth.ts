import { z } from "zod";

const usernameSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, "usernameMin")
  .max(20, "usernameMax")
  .regex(
    /^[a-z0-9_]+$/,
    "usernameFormat",
  );

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("emailInvalid"),
  password: z.string().min(1, "passwordRequired"),
});

export const registerSchema = z.object({
  name: z.string().trim().min(2, "nameRequired").max(60),
  username: usernameSchema,
  email: z.string().trim().toLowerCase().email("emailInvalid"),
  password: z
    .string()
    .min(8, "passwordMin")
    .max(72, "passwordMax"),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
