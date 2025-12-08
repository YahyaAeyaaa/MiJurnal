import { z } from "zod";

export const profileSchema = z.object({
  username: z
    .string()
    .min(1, "Nama pengguna harus diisi")
    .trim(),
  email: z
    .string()
    .trim()
    .email("Format email tidak valid")
    .min(1, "Alamat email wajib diisi"),
  phone_number: z
    .string()
    .trim()
    .min(12, "Nomor telepon minimal 12 digit")
    .max(15, "Nomor telepon maksimal 15 digit")
    .regex(/^[0-9]+$/, "Nomor telepon hanya boleh berisi angka")
    .min(1, "Nomor telepon wajib diisi"),
  office_address: z
    .string()
    .min(1, "Alamat harus diisi")
    .trim(),
  image: z
    .any()
    .optional()
    .nullable()
    .refine(
      (file) => {
        // If no file is provided, it's optional (user might not want to change photo)
        if (!file || file === null) return true;
        // If file is provided, it must be a File instance
        if (file instanceof File) {
          // Check file type
          const validTypes = ["image/png", "image/jpeg", "image/jpg"];
          if (!validTypes.includes(file.type)) {
            return false;
          }
          // Check file size (max 2MB)
          if (file.size > 2 * 1024 * 1024) {
            return false;
          }
        }
        return true;
      },
      {
        message: "Format gambar tidak sesuai. Hanya PNG, JPG, atau JPEG. Maksimal 2MB.",
      }
    ),
});

