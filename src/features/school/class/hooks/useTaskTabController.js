import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Toasts } from "../../../../utils/Toast";
import apiClient from "../../../../lib/axios";

export function useTaskTabController(classId) {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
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
        type: 'assignments',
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
        const assignmentsData = response.data.data.assignments;
        
        setTasks(assignmentsData.data);
        setFilteredTasks(assignmentsData.data);
        setTotalItems(assignmentsData.pagination.total);
        setCurrentPage(assignmentsData.pagination.current_page);
        setTotalPages(assignmentsData.pagination.last_page);
      }
    } catch (error) {
      Toasts("danger", 3000, "Error", "Gagal mengambil data tugas");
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

  const handleView = (taskId) => {
    navigate(`/sekolah/kelas/${classId}/tugas/${taskId}`);
  };

  const handleExportGrades = (taskId) => {
    console.log("Export grades for task:", taskId);
    Toasts("success", 3000, "Success", "Export nilai berhasil");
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
    tasks,
    filteredTasks,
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
    handleExportGrades,
  };
}
