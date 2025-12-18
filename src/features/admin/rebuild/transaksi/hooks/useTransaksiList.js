import { useEffect, useState, useCallback } from "react";
import apiClient from "../../../../../lib/axios";

export default function useTransaksiList({
  search = "",
  status = "",
  startDate = "",
  endDate = "",
  page = 1,
  perPage = 10,
}) {
  const [data, setData] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await apiClient.get("/payment/web/transaction", {
        params: {
          search,
          status,
          start_date: startDate,
          end_date: endDate,
          page,
          per_page: perPage,
        },
      });

      /**
       * BE sesuai kirim:
       * {
       *   meta: { ... },
       *   data: [ ... ]
       * }
       */
      setData(res.data?.data ?? []);
      setMeta(res.data?.meta ?? null);
    } catch (err) {
      console.error("Fetch transaksi error:", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [search, status, startDate, endDate, page, perPage]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    meta,
    loading,
    error,
    refetch: fetchData,
  };
}
