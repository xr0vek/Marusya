import { z } from "zod";

export const RegisterFormInputSchema = z
  .object({
    email: z.string().email(),
    name: z.string().min(3),
    surname: z.string().min(3),
    password: z.string().min(6),
    confirmPassword: z.string().min(6),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  });

export type RegisterFormInput = z.infer<typeof RegisterFormInputSchema>;
