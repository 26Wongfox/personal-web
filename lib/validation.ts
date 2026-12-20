import { z } from "zod";
export const itemSchema = z.object({ name: z.string().trim().min(1).max(100) });
export type ItemInput = z.infer<typeof itemSchema>;
