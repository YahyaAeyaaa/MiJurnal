import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Toasts } from "../../../../utils/Toast";
import apiClient from "../../../../lib/axios";

export function useJournalTabController(classId) {
  const navigate = useNavigate();
  const [journals, setJournals] = useState([]);
  const [filteredJournals, setFilteredJournals] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);

  const [filters, setFilters] = useState({
    created_from: "",
    created_to: "",
  });

  const [searchTerm, setSearchTerm] = useState("");
  const isMountedRef = useRef(false);

  const fetchData = async (filterParams = {}, search = "", page = 1) => {
    setLoading(true);

    try {
      const params = {
        page: page,
        per_page: itemsPerPage,
        type: 'journals',
      };

      if (search) {
        params.search = search;
      }

      if (filterParams.created_from) {
        params.start_date = filterParams.created_from;
      }

      if (filterParams.created_to) {
        params.end_date = filterParams.created_to;
      }

      const response = await apiClient.get(
        `/school-classrooms/${classId}`,
        { params }
      );

      if (response.data.meta.code === 200) {
        const journalsData = response.data.data.journals;
        
        setJournals(journalsData.data);
        setFilteredJournals(journalsData.data);
        setTotalItems(journalsData.pagination.total);
        setCurrentPage(journalsData.pagination.current_page);
        setTotalPages(journalsData.pagination.last_page);
      }
    } catch (error) {
      Toasts("danger", 3000, "Error", "Gagal mengambil data jurnal");
      console.error("Fetch error:", error);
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

  const handleResetFilter = () => {
    setFilters({
      created_from: "",
      created_to: "",
    });
    setSearchTerm("");
    setCurrentPage(1);
    setShowFilterModal(false);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleView = (journalId) => {
    navigate(`/sekolah/kelas/${classId}/jurnal/${journalId}`);
  };

  const handlePrintReport = () => {
    console.log("Print report for class:", classId);
    Toasts("success", 3000, "Success", "Cetak laporan jurnal berhasil");
  };

  useEffect(() => {
    if (!isMountedRef.current) {
      isMountedRef.current = true;
      fetchData(filters, searchTerm, currentPage);
      return;
    }

    fetchData(filters, searchTerm, currentPage);
  }, [filters, searchTerm, currentPage, classId]);

  return {
    journals,
    filteredJournals,
    loading,
    currentPage,
    itemsPerPage,
    totalPages,
    totalItems,
    showFilterModal,
    setShowFilterModal,
    filters,
    searchTerm,

    handleSearch,
    handleApplyFilter,
    handleResetFilter,
    handlePageChange,
    handleView,
    handlePrintReport,
  };
}