import { z } from "zod";
import type { ApplicationInput } from "../api/client";

export const joinSchema = z.object({
  full_name: z.string().trim().min(2, "Напишите имя и фамилию").max(100),
  email: z.string().trim().email("Проверьте почту"),
  phone: z
    .string()
    .trim()
    .refine((value) => value === "" || value.replace(/\D/g, "").length >= 10, "Проверьте номер")
    .optional(),
  telegram: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^@?[A-Za-z0-9_]{4,32}$/.test(value),
      "Ник в телеграме: 4–32 символа, латиница",
    )
    .optional(),
  faculty: z.string().trim().max(120).optional(),
  course: z.enum(["1", "2", "3", "4", "5", "6"], { message: "Выберите курс" }),
  direction: z.enum(["web", "api", "notify", "design", "media", "other"]),
  motivation: z
    .string()
    .trim()
    .min(50, "Хотя бы 50 символов — нам важно понять, зачем тебе это")
    .max(2000),
  consent: z
    .boolean()
    .refine((value) => value, { message: "Без согласия мы не можем принять заявку" }),
});

export type JoinFormValues = z.infer<typeof joinSchema>;

export function toPayload(values: JoinFormValues, turnstileToken: string): ApplicationInput {
  return {
    ...values,
    course: Number(values.course) as 1 | 2 | 3 | 4 | 5 | 6,
    phone: values.phone || null,
    telegram: values.telegram ? values.telegram.replace(/^@?/, "@") : null,
    faculty: values.faculty || null,
    turnstile_token: turnstileToken,
    honeypot: "",
  };
}
