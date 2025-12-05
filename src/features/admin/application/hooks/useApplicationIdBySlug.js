import { useEffect, useState, useCallback } from "react";
import { getApplicationBySlug } from "../services/applicationService";

/**
 * Ambil applicationId berdasarkan slug.
 * Membungkus semua logic fetch di hook agar page tetap tipis.
 */
export const useApplicationIdBySlug = (slug) => {
  const [applicationId, setApplicationId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    if (!slug) {
      setError("Slug aplikasi tidak ditemukan");
      setApplicationId(null);
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const result = await getApplicationBySlug(slug);
      const id = result?.application?.id;
      if (id) {
        setApplicationId(id);
      } else {
        setError("Aplikasi tidak ditemukan");
        setApplicationId(null);
      }
    } catch (err) {
      setError(err?.message || "Gagal memuat aplikasi");
      setApplicationId(null);
    } finally {
      setIsLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    load();
  }, [load]);

  return { applicationId, isLoading, error, reload: load };
};

