import { useState, useEffect, useCallback } from "react";
import apiClient from "../../../../lib/axios";
import { getApiUrl } from "../../../../config/api";
import { Toasts } from "../../../../utils/Toast";

export const useTestimonialSection = () => {
  const [loading, setLoading] = useState(false);
  const [testimonials, setTestimonials] = useState([]);
  const [leadInText, setLeadInText] = useState("");
  const [error, setError] = useState(null);

  // Normalisasi respons BE
  const normalizeList = (raw) => {
    if (Array.isArray(raw)) return raw;
    if (raw?.data && Array.isArray(raw.data)) return raw.data;
    return [];
  };

  // GET ALL
  const fetchTestimonials = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const { data } = await apiClient.get(getApiUrl("/testimonials"));
      const fetched = normalizeList(data?.data);
      setTestimonials(fetched);

      if (fetched.length > 0) {
        setLeadInText(fetched[0]?.lead_in_text || "");
      }
    } catch (err) {
      const message =
        err?.response?.data?.message || "Gagal memuat data testimonial.";

      setError(err);
      Toasts("error", 3000, "Gagal", message);
    } finally {
      setLoading(false);
    }
  }, []);

  // GET BY ID
  const getTestimonialById = useCallback(async (id) => {
    try {
      const { data } = await apiClient.get(getApiUrl(`/testimonials/${id}`));
      return data?.data || null;
    } catch (err) {
      const message =
        err?.response?.data?.message || "Gagal mengambil data testimonial.";

      Toasts("error", 3000, "Gagal", message);
      throw err;
    }
  }, []);

  // CREATE
  const createTestimonial = useCallback(async (payload) => {
    setLoading(true);
    setError(null);

    try {
      const { data } = await apiClient.post(
        getApiUrl("/testimonials"),
        payload
      );

      const newItem = data?.data || null;

      if (newItem) {
        setTestimonials((prev) => [...prev, newItem]);
      }

      Toasts("success", 3000, "Berhasil", "Testimonial berhasil ditambahkan!");
      return newItem;
    } catch (err) {
      const message =
        err?.response?.data?.errors?.[0] ||
        err?.response?.data?.message ||
        err.message ||
        "Terjadi kesalahan saat menambahkan testimonial.";

      setError(err);
      Toasts("error", 3000, "Gagal", message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // UPDATE LEAD-IN TEXT
  const updateLeadInText = async (text) => {
    if (!testimonials || testimonials.length === 0) return;

    const first = testimonials[0];

    const formData = new FormData();
    formData.append("lead_in_text", text);
    formData.append("name", first.name);
    formData.append("comment", first.comment);
    formData.append("application", first.application);
    formData.append("rating", first.rating);

    try {
      await apiClient.post(
        getApiUrl(`/testimonials/${first.id}?_method=PUT`),
        formData
      );

      Toasts("success", 3000, "Berhasil", "Lead-in text berhasil diperbarui");
      fetchTestimonials();
    } catch (error) {
      Toasts("error", 3000, "Gagal", "Lead-in text gagal diperbarui");
    }
  };

  // UPDATE
  const updateTestimonial = useCallback(async (id, payload) => {
    setLoading(true);
    setError(null);

    try {
      const { data } = await apiClient.post(
        getApiUrl(`/testimonials/${id}?_method=PUT`),
        payload
      );

      const updated = data?.data;

      setTestimonials((prev) =>
        prev.map((item) => (item.id === id ? updated : item))
      );

      Toasts("success", 3000, "Berhasil", "Testimonial berhasil diperbarui!");
      return updated;
    } catch (err) {
      const message =
        err?.response?.data?.errors?.[0] ||
        err?.response?.data?.message ||
        err.message ||
        "Terjadi kesalahan saat memperbarui testimonial.";

      setError(err);
      Toasts("error", 3000, "Gagal", message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // DELETE
  const deleteTestimonial = useCallback(async (id) => {
    setLoading(true);
    setError(null);

    try {
      await apiClient.delete(getApiUrl(`/testimonials/${id}`));

      setTestimonials((prev) => prev.filter((item) => item.id !== id));

      Toasts("success", 3000, "Berhasil", "Testimonial berhasil dihapus!");
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        "Terjadi kesalahan saat menghapus testimonial.";

      setError(err);
      Toasts("error", 3000, "Gagal", message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // AUTO FETCH
  useEffect(() => {
    fetchTestimonials();
  }, [fetchTestimonials]);

  return {
    testimonials,
    leadInText,
    setLeadInText,
    loading,
    error,

    fetchTestimonials,
    createTestimonial,
    updateTestimonial,
    updateLeadInText,
    deleteTestimonial,
    getTestimonialById,
  };
};

export default useTestimonialSection;
