import { useEffect, useState, useCallback } from "react";
import apiClient from "../../../../../lib/axios";

export default function useTransaksiDetail(id) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDetail = useCallback(async () => {
    if (!id) return; // ⛔ stop kalau id undefined

    setLoading(true);
    setError(null);

    try {
      const res = await apiClient.get(
        `/payment/web/transaction/${id}`
      );

      // API kamu: { meta, data: [ {...} ] }
      setData(res.data?.data ?? null);
    } catch (err) {
      console.error("Fetch detail transaksi error:", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchDetail();
  }, [fetchDetail]);

  return {
    data,
    loading,
    error,
    refetch: fetchDetail,
  };
}
