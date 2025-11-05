import { z } from "zod";

export const FetchUserSchema = z.object({
  name: z.string(),
  surname: z.string(),
  email: z.string(),
  favorites: z.array(z.string()),
});

export type FetchUser = z.infer<typeof FetchUserSchema>;
