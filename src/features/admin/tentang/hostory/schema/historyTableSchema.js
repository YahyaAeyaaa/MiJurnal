import { z } from "zod";

export const historyItemSchema = z.object({
  year: z.string().min(1),
  description: z.string().min(1)
});

export const historyArraySchema = z.object({
  histories: z
    .array(historyItemSchema)
    .min(1, "Minimal harus ada 1 histori")
    .max(5, "Maksimal 5 histori"),
});
