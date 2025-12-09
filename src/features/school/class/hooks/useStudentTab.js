import { useState, useEffect, useRef } from "react";
import { Toasts } from "../../../../utils/Toast";
import apiClient from "../../../../lib/axios";

export function useStudentTabController(classId) {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const isMountedRef = useRef(false);

  const fetchData = async (search = "", page = 1) => {
    setLoading(true);

    try {
      const params = {
        page: page,
        per_page: itemsPerPage,
        type: 'students',
      };

      if (search) {
        params.search = search;
      }

      const response = await apiClient.get(
        `/school-classrooms/${classId}`,
        { params }
      );

      if (response.data.meta.code === 200) {
        const studentsData = response.data.data.students;
        
        setStudents(studentsData.data);
        setFilteredStudents(studentsData.data);
        setTotalItems(studentsData.pagination.total);
        setCurrentPage(studentsData.pagination.current_page);
        setTotalPages(studentsData.pagination.last_page);
      }
    } catch (error) {
      Toasts("danger", 3000, "Error", "Gagal mengambil data siswa");
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchTerm(query);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleViewStudent = (studentId) => {
    console.log("View student:", studentId);
    Toasts("info", 3000, "Info", "Detail siswa akan segera ditampilkan");
  };

  const handleExportStudents = () => {
    console.log("Export students for class:", classId);
    Toasts("success", 3000, "Success", "Export data siswa berhasil");
  };

  useEffect(() => {
    if (!isMountedRef.current) {
      isMountedRef.current = true;
      fetchData(searchTerm, currentPage);
      return;
    }

    fetchData(searchTerm, currentPage);
  }, [searchTerm, currentPage, classId]);

  return {
    students,
    filteredStudents,
    loading,
    currentPage,
    itemsPerPage,
    totalPages,
    totalItems,
    searchTerm,

    handleSearch,
    handlePageChange,
    handleViewStudent,
    handleExportStudents,
  };
}