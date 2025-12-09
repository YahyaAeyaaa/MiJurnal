import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Toasts } from "../../../../../utils/Toast";
import { useTeacherApi } from "../api/apiTeacher";

export function useTeacherController() {
  const teacherApi = useTeacherApi();
  const navigate = useNavigate();
  
  const [teachers, setTeachers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [lastPage, setLastPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showFilterModal, setShowFilterModal] = useState(false);

  const [filters, setFilters] = useState({
    status: "",
    start: "",
    end: "",
  });

  const [sortConfig, setSortConfig] = useState({ 
    key: "", 
    direction: "" 
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  const [classrooms, setClassrooms] = useState([]);
  const [classroomLoading, setClassroomLoading] = useState(false);
  const [classroomPage, setClassroomPage] = useState(1);
  const [classroomTotalPages, setClassroomTotalPages] = useState(1);
  const [classroomTotalItems, setClassroomTotalItems] = useState(0);
  
  const [classroomFilters, setClassroomFilters] = useState({
    tugasAwal: "",
    tugasAkhir: "",
    siswaAwal: "",
    siswaAkhir: "",
    tanggalAwal: "",
    tanggalAkhir: "",
  });

  const [classroomSort, setClassroomSort] = useState({
    key: "",
    direction: "asc",
  });

  const [classroomSearch, setClassroomSearch] = useState("");

  const abortControllerRef = useRef(null);
  const lastFiltersRef = useRef({});

  const buildApiParams = (filterParams, sortParams, search, page) => {
    const params = { page };

    if (search) {
      params.search = search;
    }

    if (sortParams.key && sortParams.direction) {
      params.sort_direction = sortParams.direction;
    }

    if (filterParams.status) {
      params.status = filterParams.status.toLowerCase();
    }

    if (filterParams.start) {
      params.date_from = filterParams.start;
    }
    if (filterParams.end) {
      params.date_to = filterParams.end;
    }

    return params;
  };

  const buildClassroomParams = (filterParams, sortParams, search, page) => {
    const params = { page };

    if (search) {
      params.search = search;
    }

    if (sortParams.key && sortParams.direction) {
      params.sort_by = sortParams.key;
      params.sort_direction = sortParams.direction;
    }

    if (filterParams.tugasAwal) {
      params.assignments_min = filterParams.tugasAwal;
    }
    if (filterParams.tugasAkhir) {
      params.assignments_max = filterParams.tugasAkhir;
    }

    if (filterParams.siswaAwal) {
      params.students_min = filterParams.siswaAwal;
    }
    if (filterParams.siswaAkhir) {
      params.students_max = filterParams.siswaAkhir;
    }

    if (filterParams.tanggalAwal) {
      params.date_from = filterParams.tanggalAwal;
    }
    if (filterParams.tanggalAkhir) {
      params.date_to = filterParams.tanggalAkhir;
    }

    return params;
  };

  const resetAbortController = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();
  };

  const fetchData = async (filterParams = {}, sortParams = {}, search = "", page = 1) => {
    resetAbortController();
    setLoading(true);

    try {
      const apiParams = buildApiParams(filterParams, sortParams, search, page);
      const res = await teacherApi.list(apiParams);

      const data = res?.data?.data || [];
      const pagination = res?.data?.meta?.pagination || {};

      const transformedData = data.map((teacher) => {
        const isPremium = teacher.profile?.is_premium === 1;
        const status = isPremium ? "Premium" : "Basic";

        return {
          id: teacher.id,
          nama: teacher.name,
          tanggal: teacher.profile?.create_at || "-",
          role: "Pengajar",
          status: status,
          profile: teacher.profile,
        };
      });

      setTeachers(transformedData);
      setLastPage(pagination.last_page || 1);
      setItemsPerPage(pagination.per_page || 10);
      setTotalItems(pagination.total || 0);
    } catch (error) {
      if (error.name !== "AbortError") {
        Toasts("danger", 3000, "Error", "Gagal mengambil data pengajar");
        console.error("Fetch error:", error);
      }
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  };

  const handleShowDetail = async (id) => {
    try {
      setLoading(true);
      const res = await teacherApi.detail(id);
      const data = res?.data?.data || null;
      
      if (data) {
        const transformedData = {
          id: data.id,
          nama: data.name,
          email: data.email,
          tanggal: data.premium_expired_at || "-",
          ttl: data.birthdate || "-",
          alamat: data.address || "-",
          identitas: data.identity_number || "-",
          jenisKelamin: data.gender === "male" ? "Laki-Laki" : "Perempuan",
          role: "Pengajar",
          status: data.premium_expired_at ? "Premium" : "Basic",
          totalClass: data.total_class || 0,
          totalAssignments: data.total_assignments || 0,
          totalJurnal: data.total_jurnal || 0,
          totalStudents: data.total_students || 0,
        };
        
        setSelectedTeacher(transformedData);
        return transformedData;
      }
      return null;
    } catch (error) {
      Toasts("error", 3000, "Error", "Gagal mengambil detail pengajar");
      console.error("Fetch error:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchClassrooms = async (teacherId) => {
    try {
      setClassroomLoading(true);
      const apiParams = buildClassroomParams(
        classroomFilters,
        classroomSort,
        classroomSearch,
        classroomPage
      );

      const res = await teacherApi.classrooms(teacherId, apiParams);
      const data = res?.data?.data || [];
      const pagination = res?.data?.meta?.pagination || {};

      const transformedData = data.map((classroom) => ({
        id: classroom.id,
        nama_kelas: classroom.name || "-",
        jumlah_tugas: classroom.total_assignments || 0,
        jumlah_siswa: classroom.total_students || 0,
        tanggal: classroom.created_at || "-",
      }));

      setClassrooms(transformedData);
      setClassroomTotalPages(pagination.last_page || 1);
      setClassroomTotalItems(pagination.total || 0);
    } catch (error) {
      Toasts("error", 3000, "Error", "Gagal mengambil data kelas");
      console.error("Fetch classrooms error:", error);
      setClassrooms([]);
    } finally {
      setClassroomLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchTerm(query);
    setCurrentPage(1);
  };

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key !== key) {
        return { key, direction: "asc" };
      }
      
      if (prev.direction === "") {
        return { key, direction: "asc" };
      } else if (prev.direction === "asc") {
        return { key, direction: "desc" };
      } else {
        return { key: "", direction: "" };
      }
    });
    setCurrentPage(1);
  };

  const handleApplyFilter = (appliedFilters) => {
    setFilters(appliedFilters);
    setCurrentPage(1);
    setShowFilterModal(false);
  };

  const handleResetFilter = () => {
    setFilters({
      status: "",
      start: "",
      end: "",
    });
    setCurrentPage(1);
    setShowFilterModal(false);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleView = (id) => {
    navigate(`/sekolah/pengguna/pengajar/${id}`);
  };

  useEffect(() => {
    fetchData(filters, sortConfig, searchTerm, currentPage);

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  useEffect(() => {
    const currentState = {
      filters,
      sortConfig,
      searchTerm,
      currentPage,
    };

    const lastState = lastFiltersRef.current;

    if (JSON.stringify(currentState) !== JSON.stringify(lastState)) {
      lastFiltersRef.current = currentState;
      fetchData(filters, sortConfig, searchTerm, currentPage);
    }
  }, [filters, sortConfig, searchTerm, currentPage]);

  return {
    teachers,
    loading,
    currentPage,
    itemsPerPage,
    lastPage,
    totalItems,
    showFilterModal,
    setShowFilterModal,
    filters,
    setFilters,
    sortConfig,
    searchTerm,
    selectedTeacher,

    classrooms,
    classroomLoading,
    classroomFilters,
    setClassroomFilters,
    classroomSearch,
    setClassroomSearch,
    classroomSort,
    setClassroomSort,
    classroomPage,
    setClassroomPage,
    classroomTotalPages,
    classroomTotalItems,

    fetchData,
    handleShowDetail,
    fetchClassrooms,
    handleSearch,
    handleSort,
    handleApplyFilter,
    handleResetFilter,
    handlePageChange,
    handleView,
  };
}