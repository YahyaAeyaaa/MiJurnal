import { z } from "zod";

export const teamFormSchema = z.object({
  deskripsiSingkat: z.string().min(5, "Deskripsi wajib diisi"),

  members: z
    .array(
      z.object({
        position: z.string().min(1, "Jabatan wajib diisi"),
        photo: z.union([z.instanceof(File), z.string()]).nullable().optional(),
      })
    )
    .max(5, "Maksimal 5 anggota tim")
    .refine(
      (members) =>
        members.some(
          (m) =>
            m.position.trim().length > 0 &&
            (m.photo instanceof File ||
              (typeof m.photo === "string" && m.photo.length > 0))
        ),
      {
        message: "Minimal 1 anggota wajib memiliki jabatan dan foto",
        path: ["members"],
      }
    ),
});
