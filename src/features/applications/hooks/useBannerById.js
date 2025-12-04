import { useCallback, useEffect, useState } from "react";
import { fetchBannerById } from "../services/bannerService";

export const useBannerById = ({ sectionId, bannerId, enabled = true }) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadBanner = useCallback(async () => {
    if (!enabled || !sectionId || !bannerId) {
      return null;
    }

    setIsLoading(true);
    setError(null);

    try {
      const banner = await fetchBannerById({ sectionId, bannerId });
      setData(banner);
      return banner;
    } catch (err) {
      console.error("Failed to fetch banner by id:", err);
      setError("Gagal memuat banner.");
      setData(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [enabled, sectionId, bannerId]);

  useEffect(() => {
    loadBanner();
  }, [loadBanner]);

  return {
    data,
    isLoading,
    error,
    reload: loadBanner,
  };
};


