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

  // GET
  const fetchPromotion = async () => {
    try {
      setLoading(true);

      // GET
      const res = await apiClient.get("/promotions");

      if (res.data) {
        // antisipasi response API
        const list =
          res.data.data?.data ||
          res.data.data ||
          [];

        if (!Array.isArray(list) || list.length === 0) {
          Toasts("warning", 3000, "Data Promotion Section masih kosong!");
          return;
        }

        // Ambil data terakhir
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

  // SAVE
  const savePromotion = async (onSuccess, payload) => {
    try {
      setLoading(true);

      const empty = Object.values(payload).some(
        (v) => typeof v === "string" && v.trim() === ""
      );

      if (empty) {
        Toasts("warning", 3000, "Semua field harus diisi!");
        return;
      }

      const formattedPayload = {
        title: payload.judul_section,
        subtitle: payload.subjudul_section,
        button_label: payload.label_tombol,
        button_link: payload.button_link ?? null,
        active_users: payload.active_user,
        app_users: payload.app_user,
        app_rating: payload.app_rate,
      };

      // PUT or POST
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
    savePromotion,
  };
};
