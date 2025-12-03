import { z } from "zod";

const stripHtml = (value) => value.replace(/<[^>]*>/g, "").trim();

// ini bener ga si impementasinya aku ????, hmmmmm
const newsFormSchema = z
  .object({
    category_id: z
      .string()
      .min(1, "Kategori berita wajib dipilih."),
    title: z
      .string()
      .trim()
      .min(1, "Judul berita wajib diisi."),
    tags: z
      .array(z.string())
      .min(1, "Minimal satu hashtag harus ditambahkan."),
    content: z
      .string()
      .refine(
        (value) => stripHtml(value).length > 0,
        "Konten berita tidak boleh kosong."
      ),
    thumbnailFile: z.any(),
  })
  .superRefine((data, ctx) => {
    if (!data.thumbnailFile) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Thumbnail wajib diunggah.",
        path: ["thumbnailFile"],
      });
    }
  });
  
export const validateForm = (formData, thumbnailFile) => {
  try {
    newsFormSchema.parse({
      ...formData,
      thumbnailFile,
    });
    return null;
  } catch (error) {
    if (error instanceof z.ZodError) {
      return error.issues[0]?.message || "Data formulir tidak valid.";
    }

    console.error("Unexpected validation error:", error);
    return "Terjadi kesalahan saat memvalidasi formulir.";
  }
};
