import { useCallback, useEffect, useMemo, useState } from "react";
import { getNewsList } from "../services/newsService";

const formatDate = (dateString) => {
  if (!dateString) return "-";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const mapNewsItem = (item) => ({
  ...item,
  category: item.category?.title || item.category_id || "-",
  views: item.views ?? 0,
  uploadDate: formatDate(item.created_at),
  status: item.is_published ? "Dipublikasikan" : "Draft",
});

export const useNewsList = (initialPage = 1) => {
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: initialPage,
    perPage: 10,
    total: 0,
    lastPage: 1,
  });
  const [filters, setFilters] = useState({
    search: "",
    categoryId: "",
  });

  const loadNews = useCallback(
    async (page = pagination.currentPage) => {
      setIsLoading(true);
      setError(null);

      try {
        const params = {
          page,
          per_page: pagination.perPage,
        };

        if (filters.search) params.search = filters.search;
        if (filters.categoryId) params.category_id = filters.categoryId;

        const { data, pagination: metaPagination } = await getNewsList(params);
        setNews(data.map(mapNewsItem));

        if (metaPagination) {
          setPagination((prev) => ({
            ...prev,
            currentPage: metaPagination.currentPage,
            perPage: metaPagination.perPage,
            total: metaPagination.total,
            lastPage: metaPagination.lastPage,
          }));
        } else {
          setPagination((prev) => ({ ...prev, currentPage: page }));
        }
      } catch (err) {
        console.error("Failed to fetch news list:", err);
        setError("Gagal memuat berita.");
        setNews([]);
      } finally {
        setIsLoading(false);
      }
    },
    [filters.categoryId, filters.search, pagination.currentPage, pagination.perPage]
  );

  useEffect(() => {
    loadNews();
  }, [filters, pagination.currentPage, loadNews]);

  const setPage = (page) => {
    setPagination((prev) => ({ ...prev, currentPage: page }));
  };

  const refresh = () => loadNews(pagination.currentPage);

  const startIndex = useMemo(
    () => (pagination.currentPage - 1) * pagination.perPage,
    [pagination.currentPage, pagination.perPage]
  );

  return {
    news,
    isLoading,
    error,
    pagination,
    filters,
    setFilters,
    setPage,
    refresh,
    startIndex,
  };
};


