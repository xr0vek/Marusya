import { z } from "zod";

export const LoginFromInutSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export type LoginFormInput = z.infer<typeof LoginFromInutSchema>;
