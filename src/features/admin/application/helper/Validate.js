import { z } from "zod";

const heroSectionSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Headline wajib diisi."),
  description: z
    .string()
    .trim()
    .min(1, "Description wajib diisi."),
  image: z
    .any()
    .refine(
      (value) => value !== null && value !== undefined,
      "Background image wajib diisi."
    )
    .refine(
      (value) => value instanceof File,
      "Silakan upload file gambar baru."
    ),
});

/**
 * Validate hero section form and return errors per field
 * @param {Object} formData - Form data object with title, description, image
 * @returns {Object} Object with field names as keys and error messages as values
 */
export const validateHeroSectionForm = (formData) => {
  const result = heroSectionSchema.safeParse(formData);

  if (result.success) {
    return {};
  }

  // Format errors per field
  const errors = {};
  result.error.issues.forEach((issue) => {
    const field = issue.path[0];
    if (field && !errors[field]) {
      errors[field] = issue.message;
    }
  });

  return errors;
};

