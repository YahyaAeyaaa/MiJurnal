// hooks/usePremiumDetail.jsx
import { useState, useEffect } from "react";
import axios from "axios";

export default function usePremiumDetail(id) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchDetail = async () => {
      setLoading(true);
      setError(null);
      setData(null);

      try {
        const token = localStorage.getItem("token"); 
        if (!token) throw new Error("Token tidak tersedia");

        const response = await axios.get(
          `https://apidev-mijurnal.hummatech.com/api/premium-packages/${id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (response.data?.meta?.code === 200) {
          setData(response.data.data);
        } else {
          throw new Error(response.data?.meta?.message || "Gagal mengambil data paket");
        }
      } catch (err) {
        setError(err.message || "Terjadi kesalahan");
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  return { data, loading, error };
}
