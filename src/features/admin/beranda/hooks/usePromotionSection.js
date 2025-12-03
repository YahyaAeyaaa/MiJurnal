import { useState, useEffect } from "react";
import apiClient from "../../../../lib/axios";
import { Toasts } from "../../../../utils/Toast";

export const usePromotionSection = () => {
  const [loading, setLoading] = useState(false);
  const [promotionId, setPromotionId] = useState(null);

  const [formData, setFormData] = useState({
    judul_section: "",
    subjudul_section: "",
    label_tombol: "",
    active_user: "",
    app_user: "",
    app_rate: "",
  });

  const [errors, setErrors] = useState({});

  // GET
  const fetchPromotion = async () => {
    try {
      setLoading(true);

      const res = await apiClient.get("/promotions");

      if (res.data) {
        const list =
          res.data.data?.data ||
          res.data.data ||
          [];

        if (!Array.isArray(list) || list.length === 0) {
          Toasts("warning", 3000, "Data Promotion Section masih kosong!");
          return;
        }

        const latest = list[list.length - 1];

        setPromotionId(latest.id);

        setFormData({
          judul_section: latest.title || "",
          subjudul_section: latest.subtitle || "",
          label_tombol: latest.button_label || "",
          active_user: latest.active_users || "",
          app_user: latest.app_users || "",
          app_rate: latest.app_rating || "",
        });
      }
    } catch (error) {
      console.error(error);
      Toasts("error", 3000, "Gagal memuat data Promotion Section.");
    } finally {
      setLoading(false);
    }
  };

  // SAVE + VALIDASI MANUAL
  const savePromotion = async (onSuccess, payload) => {
    try {
      setLoading(true);

      const newErrors = {};

      Object.entries(payload).forEach(([key, val]) => {
        if (typeof val === "string" && val.trim() === "") {
          newErrors[key] = "Field ini wajib diisi!";
        }
      });

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        setLoading(false);
        return;
      }

      setErrors({});

      const formattedPayload = {
        title: payload.judul_section,
        subtitle: payload.subjudul_section,
        button_label: payload.label_tombol,
        button_link: payload.button_link ?? null,
        active_users: payload.active_user,
        app_users: payload.app_user,
        app_rating: payload.app_rate,
      };

      // PUT atau POST
      if (promotionId) {
        await apiClient.put(`/promotions/${promotionId}`, formattedPayload);
        Toasts("success", 3000, "Berhasil memperbarui Promotion Section!");
      } else {
        await apiClient.post(`/promotions`, formattedPayload);
        Toasts("success", 3000, "Berhasil menambahkan Promotion Section!");
      }

      if (onSuccess) onSuccess();
    } catch (error) {
      console.error(error);
      Toasts("error", 3000, "Gagal menyimpan Promotion Section.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPromotion();
  }, []);

  return {
    loading,
    formData,
    setFormData,
    errors,
    savePromotion,
  };
};
