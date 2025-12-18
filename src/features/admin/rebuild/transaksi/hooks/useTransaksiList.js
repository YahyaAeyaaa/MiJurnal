import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Toasts } from "../../../../../utils/Toast";
import apiClient from "../../../../../lib/axios";

export function useTransaksiList() {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [lastPage, setLastPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showFilterModal, setShowFilterModal] = useState(false);

  const [filters, setFilters] = useState({
    status: "",
    package: "",
    start: "",
    end: "",
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);

  const abortControllerRef = useRef(null);
  const lastFiltersRef = useRef({});

  const buildApiParams = (filterParams, search, page) => {
    const params = { 
      page,
      per_page: itemsPerPage 
    };

    if (search) {
      params.search = search;
    }

    if (filterParams.status) {
      params.status = filterParams.status;
    }

    if (filterParams.package) {
      params.package_type = filterParams.package;
    }

    if (filterParams.start) {
      params.start_date = filterParams.start;
    }

    if (filterParams.end) {
      params.end_date = filterParams.end;
    }

    return params;
  };

  const resetAbortController = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();
  };

  const fetchData = async (filterParams = {}, search = "", page = 1) => {
    resetAbortController();
    setLoading(true);

    try {
      const apiParams = buildApiParams(filterParams, search, page);
      const res = await apiClient.get("/payment/web/transaction", { 
        params: apiParams,
        signal: abortControllerRef.current.signal 
      });

      const data = res?.data?.data || [];
      const recordsTotal = res?.data?.recordsTotal || 0;

      const parsedTransactions = data.map(transaction => {
        let orderItems = [];

        if (transaction.order_items) {
          try {
            let orderItemsStr = transaction.order_items
              .replace(/&quot;/g, '"')
              .replace(/&amp;/g, '&')
              .replace(/&lt;/g, '<')
              .replace(/&gt;/g, '>');

            orderItems = JSON.parse(orderItemsStr);
          } catch (e) {
            console.error("Failed to parse order_items:", transaction.id, e);
            orderItems = [];
          }
        }

        return {
          ...transaction,
          order_items: orderItems,
        };
      });

      setTransactions(parsedTransactions);
      setLastPage(Math.ceil(recordsTotal / itemsPerPage));
      setCurrentPage(page);
      setTotalItems(recordsTotal);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Fetch error:", error);
      }
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  };

  const handleShow = async (reference) => {
    try {
      setLoading(true);
      const res = await apiClient.get(`/payment/web/transaction/${reference}`);
      const data = res?.data?.data || null;
      setSelectedItem(data);
      return data;
    } catch (error) {
      Toasts("error", 3000, "Error", "Gagal mengambil detail transaksi");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchTerm(query);
    setCurrentPage(1);
  };

  const handleApplyFilter = (appliedFilters) => {
    setFilters(appliedFilters);
    setCurrentPage(1);
    setShowFilterModal(false);
  };

  const handleResetFilter = (resetFilters) => {
    setFilters(resetFilters || {
      status: "",
      package: "",
      start: "",
      end: "",
    });
    setCurrentPage(1);
    setShowFilterModal(false);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleView = (reference) => {
    if (!reference) {
      Toasts("error", 3000, "Error", "Reference tidak ditemukan!");
      return;
    }
    navigate(`/admin/riwayat-transaksi/${reference}`);
  };

  const handleExportExcel = async () => {
    try {
      setLoading(true);
      const apiParams = buildApiParams(filters, searchTerm, currentPage);
      
      const response = await apiClient.get("/payment/web/transaction/export/excel", {
        params: apiParams,
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `transaksi_${new Date().toISOString().split('T')[0]}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      Toasts("success", 3000, "Berhasil", "Data berhasil diexport ke Excel");
    } catch (error) {
      Toasts("danger", 3000, "Error", "Gagal mengexport data ke Excel");
      console.error("Export Excel error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = async () => {
    try {
      setLoading(true);
      const apiParams = buildApiParams(filters, searchTerm, currentPage);
      
      const response = await apiClient.get("/payment/web/transaction/export/pdf", {
        params: apiParams,
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `transaksi_${new Date().toISOString().split('T')[0]}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      Toasts("success", 3000, "Berhasil", "Data berhasil diexport ke PDF");
    } catch (error) {
      Toasts("danger", 3000, "Error", "Gagal mengexport data ke PDF");
      console.error("Export PDF error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(filters, searchTerm, currentPage);

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  useEffect(() => {
    const currentState = {
      filters,
      searchTerm,
      currentPage,
    };

    const lastState = lastFiltersRef.current;

    if (JSON.stringify(currentState) !== JSON.stringify(lastState)) {
      lastFiltersRef.current = currentState;
      fetchData(filters, searchTerm, currentPage);
    }
  }, [filters, searchTerm, currentPage]);

  return {
    transactions,
    loading,
    currentPage,
    itemsPerPage,
    lastPage,
    totalItems,
    showFilterModal,
    setShowFilterModal,
    filters,
    searchTerm,
    selectedItem,

    fetchData,
    handleShow,
    handleSearch,
    handleApplyFilter,
    handleResetFilter,
    handlePageChange,
    handleView,
    handleExportExcel,
    handleExportPDF,
  };
}