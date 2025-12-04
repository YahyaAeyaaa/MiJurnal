import { useState, useEffect, useCallback } from "react";
import { useApplicationDetail } from "./useApplicationDetail";
import { updateHeroSection } from "../services/heroService";
import { validateHeroBannerForm } from "../helper/heroBannerValidate";
import { Toasts } from "../../../../utils/Toast";

/**
 * Hook untuk mengelola form hero banner per aplikasi (admin)
 * - Fetch detail aplikasi (termasuk banners)
 * - Mapping banner pertama ke form
 * - Validasi dengan Zod (helper)
 * - Submit update banner via API
 */
export const useHeroBannerForm = (applicationId) => {
  const { application, isLoading, error, refresh } =
    useApplicationDetail(applicationId);

  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    description: "",
    buttonText: "",
    buttonLink: "",
    image: null,
    published: true,
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const banners = application?.section?.banners || [];
  const banner = banners[0] || null;

  // Populate form saat data banner / aplikasi berubah
  useEffect(() => {
    if (!banner) return;

    setFormData((prev) => ({
      ...prev,
      title: banner.title || "",
      subtitle: banner.subtitle || "",
      description: banner.description || application?.description || "",
      buttonText: banner.button_text || application?.button_text || "",
      buttonLink: banner.button_link || application?.button_link || "",
      image: null,
      published: Boolean(banner.published),
    }));
    setFormErrors({});
  }, [banner, application]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (formErrors[name]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleFileChange = (e) => {
    const { name, value, error } = e.target;
    if (error) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (formErrors[name]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      if (!banner) return;

      // Validasi dengan Zod helper
      const errors = validateHeroBannerForm(formData);
      if (Object.keys(errors).length > 0) {
        setFormErrors(errors);
        return;
      }

      setIsSubmitting(true);

      try {
        const submitFormData = new FormData();
        submitFormData.append("title", formData.title.trim());

        if (formData.subtitle?.trim()) {
          submitFormData.append("subtitle", formData.subtitle.trim());
        }

        submitFormData.append("description", formData.description.trim());

        if (formData.buttonText?.trim()) {
          submitFormData.append("button_text", formData.buttonText.trim());
        }

        if (formData.buttonLink?.trim()) {
          submitFormData.append("button_link", formData.buttonLink.trim());
        }

        submitFormData.append("published", formData.published ? "1" : "0");

        if (formData.image instanceof File) {
          submitFormData.append("image", formData.image);
        }

        await updateHeroSection(banner.id, submitFormData);
        Toasts(
          "success",
          3000,
          "Berhasil",
          "Banner aplikasi berhasil diperbarui"
        );
        await refresh();
      } catch (err) {
        const message =
          err?.message ||
          "Gagal memperbarui banner aplikasi. Silakan coba lagi.";
        Toasts("error", 3000, "Gagal", message);
      } finally {
        setIsSubmitting(false);
      }
    },
    [banner, formData, refresh]
  );

  return {
    application,
    isLoading,
    error,
    banner,
    formData,
    formErrors,
    isSubmitting,
    handleInputChange,
    handleFileChange,
    handleSubmit,
  };
};


