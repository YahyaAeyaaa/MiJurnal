import { useState, useEffect, useCallback } from "react";
import {
  fetchTransactions,
  transformTransactionData,
} from "../services/transactionService";

/**
 * Custom hook for managing transaction data
 * @returns {Object} Transactions data, loading state, error, and actions
 */
export const useTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    perPage: 10,
    totalRecords: 0,
    totalPages: 0,
  });
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    payment_method: "",
    date_from: "",
    date_to: "",
  });

  const loadTransactions = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const start = (pagination.currentPage - 1) * pagination.perPage;
      
      const response = await fetchTransactions({
        start: start,
        length: pagination.perPage,
        search: filters.search,
        status: filters.status,
        payment_method: filters.payment_method,
        date_from: filters.date_from,
        date_to: filters.date_to,
      });

      const transformedData = transformTransactionData(response.data);
      
      setTransactions(transformedData);
      setPagination((prev) => ({
        ...prev,
        totalRecords: response.recordsFiltered,
        totalPages: Math.ceil(response.recordsFiltered / prev.perPage),
      }));
    } catch (err) {
      setError(err.message || "Gagal memuat data transaksi");
      setTransactions([]);
    } finally {
      setIsLoading(false);
    }
  }, [pagination.currentPage, pagination.perPage, filters]);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const handlePageChange = (page) => {
    setPagination((prev) => ({ ...prev, currentPage: page }));
  };

  const handleSearch = (searchValue) => {
    setFilters((prev) => ({ ...prev, search: searchValue }));
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handleFilterChange = (filterValues) => {
    setFilters((prev) => ({ ...prev, ...filterValues }));
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handlePerPageChange = (perPage) => {
    setPagination((prev) => ({ ...prev, perPage, currentPage: 1 }));
  };

  const refresh = () => {
    loadTransactions();
  };

  return {
    transactions,
    isLoading,
    error,
    pagination,
    filters,
    handlePageChange,
    handleSearch,
    handleFilterChange,
    handlePerPageChange,
    refresh,
  };
};
