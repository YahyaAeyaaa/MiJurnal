import { useState, useEffect, useCallback } from "react";
import apiClient from "../../../../lib/axios";
import { getApiUrl } from "../../../../config/api";
import { Toasts } from "../../../../utils/Toast";
import { fixUrl } from "../../../../utils/fixUrl";

export default function useSponsorSection() {
  const [loading, setLoading] = useState(false);
  const [sectionId] = useState("a07644ee-ee50-431a-b9a6-03c6c4fa874d");
  const [sponsorData, setSponsorData] = useState([]);

  const [form, setForm] = useState({
    description: "",
    images: [],
  });

  // ============================
  // FETCH SPONSOR
  // ============================
  const fetchSponsor = useCallback(async () => {
    try {
      setLoading(true);
      const res = await apiClient.get(
        getApiUrl(`/sections/${sectionId}/sponsors?_=${Date.now()}`)
      );
      const list = Array.isArray(res.data?.data) ? res.data.data : [];
      setSponsorData(list);
    } catch (err) {
      Toasts("error", 3000, "Gagal", "Gagal mengambil sponsor");
    } finally {
      setLoading(false);
    }
  }, [sectionId]);

  // ============================
  // SYNC DATA → FORM
  // ============================
  useEffect(() => {
    if (sponsorData.length === 0) {
      setForm({
        description: "",
        images: [{ id: null, file: null, preview: null }],
      });
      return;
    }

    setForm({
      description: sponsorData[0]?.description || "",
      images: sponsorData.map((row) => ({
        id: row.id,
        file: null,
        preview: fixUrl(row.image),
      })),
    });
  }, [sponsorData]);

  // ============================
  // FORM HANDLER
  // ============================
  const handleChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFile = (index, event) => {
    const file = event?.target?.files?.[0];
    if (!file) return;

    setForm((prev) => {
      const arr = [...prev.images];
      arr[index] = {
        ...arr[index],
        file,
        preview: URL.createObjectURL(file),
      };
      return { ...prev, images: arr };
    });
  };

  const addImage = () => {
    setForm((prev) => ({
      ...prev,
      images: [...prev.images, { id: null, file: null, preview: null }],
    }));
  };

  const removeImage = async (index) => {
    const item = form.images[index];
    if (item?.id) {
      await apiClient.delete(
        getApiUrl(`/sections/${sectionId}/sponsors/${item.id}`)
      );
      setSponsorData((prev) => prev.filter((i) => i.id !== item.id));
    }

    setForm((prev) => {
      const arr = prev.images.filter((_, i) => i !== index);
      return {
        ...prev,
        images: arr.length ? arr : [{ id: null, file: null, preview: null }],
      };
    });
  };

  // ============================
  // SUBMIT
  // ============================
  const handleSubmit = async () => {
    try {
      setLoading(true);

      for (let img of form.images) {
        const fd = new FormData();
        fd.append("description", form.description || "");

        // UPDATE
        if (img.id) {
          if (!img.file) continue; // skip tanpa file baru
          fd.append("image", img.file);

          await apiClient.put(
            getApiUrl(`/sections/${sectionId}/sponsors/${img.id}`),
            fd
          );
          continue;
        }

        // CREATE
        if (!img.file) continue;
        fd.append("image", img.file);

        await apiClient.post(
          getApiUrl(`/sections/${sectionId}/sponsors`),
          fd
        );
      }

      Toasts("success", 3000, "Berhasil", "Sponsor berhasil disimpan");

      // FETCH ulang data terbaru
      await fetchSponsor();

      return true;
    } catch (err) {
      Toasts("error", 3000, "Gagal", "Terjadi kesalahan saat menyimpan sponsor");
      return false;
    } finally {
      setLoading(false);
    }
  };

  // ============================
  // RETURN
  // ============================
  return {
    loading,
    sponsorData,
    form,
    handleChange,
    handleFile,
    addImage,
    removeImage,
    handleSubmit,
    fetchSponsor,
  };
}
