import { z } from "zod";

const heroSectionSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Headline wajib diisi")
    .min(3, "Headline minimal 3 karakter")
    .max(200, "Headline maksimal 200 karakter"),
  
  description: z
    .string()
    .trim()
    .min(1, "Deskripsi wajib diisi")
    .min(10, "Deskripsi minimal 10 karakter")
    .max(1000, "Deskripsi maksimal 1000 karakter"),
  
  image: z.any().optional(),
});

export const validateHeroSectionForm = (
  formData, 
  isEditMode = false, 
  existingImage = null,
  imageRemoved = false
) => {
  const errors = {};

  try {
    heroSectionSchema.parse(formData);
  } catch (error) {
    if (error instanceof z.ZodError) {
      error.issues.forEach((err) => {
        const fieldName = err.path[0];
        if (fieldName && !errors[fieldName]) {
          errors[fieldName] = err.message;
        }
      });     
    }
  }

  const hasNewFile = formData.image instanceof File;
  const imageIsNull = !formData.image;

  if (!isEditMode) {
    if (imageIsNull) {
      errors.image = "Gambar Hero wajib diupload";
    }
  } else {
    if (imageRemoved && imageIsNull) {
      errors.image = "Gambar Hero wajib diupload";
    } else if (imageIsNull && !existingImage) {
      errors.image = "Gambar Hero wajib diupload";
    }
  }

  if (hasNewFile) {
    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    const maxSize = 5 * 1024 * 1024;

    if (!validTypes.includes(formData.image.type)) {
      errors.image = "Format file harus JPG, PNG, atau WebP";
    } else if (formData.image.size > maxSize) {
      errors.image = "Ukuran file maksimal 5MB";
    }
  }

  return errors;
};