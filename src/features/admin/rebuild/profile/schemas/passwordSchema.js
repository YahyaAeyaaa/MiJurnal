import { z } from "zod";

export const passwordSchema = z
  .object({
    password: z
      .string()
      .min(1, "Password lama harus diisi")
      .trim(),
    new_password: z
      .string()
      .min(6, "Password baru minimal 6 karakter")
      .trim(),
    confirm_password: z
      .string()
      .min(1, "Konfirmasi password harus diisi")
      .trim(),
  })
  .refine((data) => data.new_password === data.confirm_password, {
    message: "Konfirmasi password tidak sama dengan password baru",
    path: ["confirm_password"],
  })
  .refine((data) => data.password !== data.new_password, {
    message: "Password baru harus berbeda dengan password lama",
    path: ["new_password"],
  });

