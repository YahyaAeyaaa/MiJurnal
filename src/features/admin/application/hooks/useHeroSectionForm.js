import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useHeroSection } from "../services/useHeroSection";
import { validateHeroSectionForm } from "../helper/Validate";

/**
 * Custom hook for managing hero section form
 * @returns {Object} Form state, handlers, and submission logic
 */
export const useHeroSectionForm = (options = {}) => {
  const { onSuccess } = options;
  const navigate = useNavigate();
  const { heroData, isLoading, error, createHero, refresh } = useHeroSection();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: null,
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleFileChange = (e) => {
    const { name, value, error: fileError } = e.target;
    if (fileError) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: fileError,
      }));
      return;
    }
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user selects a file
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form using Zod
    const validationErrors = validateHeroSectionForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setFormErrors(validationErrors);
      return;
    }

    // Clear errors if validation passes
    setFormErrors({});

    setIsSubmitting(true);

    try {
      const submitFormData = new FormData();
      submitFormData.append("title", formData.title.trim());
      submitFormData.append("description", formData.description.trim());
      submitFormData.append("image", formData.image);

      await createHero(submitFormData);
      await refresh();

      // Reset form setelah berhasil create
      setFormData({
        title: "",
        description: "",
        image: null,
      });
      setFormErrors({});

      if (onSuccess) {
        onSuccess();
      } else {
        navigate("/admin/aplikasi");
      }
    } catch (err) {
      // Handle validation errors from backend
      if (err.response?.status === 422 && err.response?.data?.errors) {
        const backendErrors = err.response.data.errors;
        const formatted = {};
        Object.keys(backendErrors).forEach((key) => {
          formatted[key] = backendErrors[key][0] || backendErrors[key];
        });
        setFormErrors(formatted);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    navigate("/admin/aplikasi");
  };

  return {
    formData,
    formErrors,
    isSubmitting,
    isLoading,
    error,
    heroData,
    handleInputChange,
    handleFileChange,
    handleSubmit,
    handleBack,
  };
};

