import { useCallback, useEffect, useState } from "react";
import { fetchApplications } from "../services/applicationService";

/**
 * Hook untuk mengambil semua aplikasi aktif untuk halaman user
 * Mengambil langsung dari endpoint applications tanpa melalui landing-apps
 */
export const useAllApplications = () => {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadApplications = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetchApplications();
      // Response dari fetchApplications sudah dalam format { applications: [...], meta: {...} }
      const apps = response.applications || [];
      
      // Filter hanya aplikasi yang aktif
      const activeApps = apps.filter(app => {
        const isActive = app.is_active === true || app.isActive === true;
        return isActive;
      });
      
      setApplications(activeApps);
    } catch (err) {
      console.error("Failed to fetch applications:", err);
      setApplications([]);
      
      if (err.code === 'TIMEOUT') {
        setError('Server tidak merespons. Periksa koneksi internet atau coba lagi nanti.');
      } else if (err.code === 'NETWORK_ERROR') {
        setError('Tidak dapat terhubung ke server. Periksa koneksi internet Anda.');
      } else {
        setError(err.message || 'Gagal memuat daftar aplikasi.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  return {
    applications,
    isLoading,
    error,
    reload: loadApplications,
  };
};

