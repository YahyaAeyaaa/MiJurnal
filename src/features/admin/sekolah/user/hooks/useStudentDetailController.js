import { useState, useEffect, useMemo } from "react";
import { useStudentApi } from "../api/apiStudent";
import { Toasts } from "../../../../../utils/Toast";

export function useStudentDetailController(studentId) {
  const studentApi = useStudentApi();
  
  const [loading, setLoading] = useState(true);
  const [student, setStudent] = useState(null);

  const [classroomSearch, setClassroomSearch] = useState("");
  const [classroomFilters, setClassroomFilters] = useState({ start: "", end: "" });
  const [classroomSort, setClassroomSort] = useState({ key: "", direction: "asc" });
  const [classroomPage, setClassroomPage] = useState(1);
  const classroomPerPage = 6;
  const [showClassroomFilter, setShowClassroomFilter] = useState(false);

  const [assignmentSearch, setAssignmentSearch] = useState("");
  const [assignmentSort, setAssignmentSort] = useState({ key: "", direction: "asc" });
  const assignmentLimit = 5; // Latest 5 only

  const [attendanceSearch, setAttendanceSearch] = useState("");
  const [attendanceSort, setAttendanceSort] = useState({ key: "", direction: "asc" });
  const [attendancePage, setAttendancePage] = useState(1);
  const attendancePerPage = 7;

  const fetchStudentDetail = async () => {
    if (!studentId) return;

    try {
      setLoading(true);
      const res = await studentApi.detail(studentId);
      // Backend shape: { student: {...}, classroom: { data, pagination }, assignment: { data, pagination }, attendance: { data, pagination } }
      const payload = res?.data?.data || null;
      const studentData = payload?.student;
      const classroomsData = payload?.classroom?.data || [];
      const assignmentsData = payload?.assignment?.data || [];
      const attendancesData = payload?.attendance?.data || payload?.attandances || [];
      
      if (studentData) {
        const transformedData = {
          id: studentData.id,
          nama: studentData.name,
          email: studentData.email,
          tanggal: studentData.premium_expired_at || "-",
          ttl: studentData.birthdate || "-",
          alamat: studentData.address || "-",
          identitas: studentData.identity_number || "-",
          jenisKelamin: studentData.gender === "male" ? "Laki-Laki" : "Perempuan",
          role: "Siswa",
          status: studentData.premium_expired_at ? "Premium" : "Basic",
          
          rawClassrooms: classroomsData,
          rawAssignments: assignmentsData,
          rawAttendances: attendancesData,
        };
        
        setStudent(transformedData);
      }
    } catch (error) {
      Toasts("error", 3000, "Error", "Gagal mengambil detail siswa");
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudentDetail();
  }, [studentId]);

  const processedClassrooms = useMemo(() => {
    if (!student?.rawClassrooms) return [];

    let data = student.rawClassrooms.map(c => ({
      id: c.id,
      nama_kelas: c.name || "-",
      tanggal_bergabung: c.created_at ? c.created_at.split('T')[0] : "-",
      jumlah_tugas: c.total_assignments || 0,
      jumlah_siswa: c.total_students || 0,
      code: c.code || "-",
    }));

    // Filter by search
    if (classroomSearch) {
      data = data.filter(c => 
        c.nama_kelas.toLowerCase().includes(classroomSearch.toLowerCase())
      );
    }

    // Filter by date range
    if (classroomFilters.start) {
      data = data.filter(c => c.tanggal_bergabung >= classroomFilters.start);
    }
    if (classroomFilters.end) {
      data = data.filter(c => c.tanggal_bergabung <= classroomFilters.end);
    }

    // Sort
    if (classroomSort.key) {
      data.sort((a, b) => {
        const A = String(a[classroomSort.key]).toLowerCase();
        const B = String(b[classroomSort.key]).toLowerCase();
        if (A < B) return classroomSort.direction === "asc" ? -1 : 1;
        if (A > B) return classroomSort.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return data;
  }, [student, classroomSearch, classroomFilters, classroomSort]);

  const classroomTotalPages = Math.max(1, Math.ceil(processedClassrooms.length / classroomPerPage));
  const paginatedClassrooms = processedClassrooms.slice(
    (classroomPage - 1) * classroomPerPage,
    classroomPage * classroomPerPage
  );

  const classroomHandlers = {
    requestSort: (key) => {
      setClassroomSort(prev => ({
        key,
        direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
      }));
    },
    resetFilter: () => {
      setClassroomFilters({ start: "", end: "" });
    },
    applyFilter: () => {
      setShowClassroomFilter(false);
      setClassroomPage(1);
    },
  };

  const processedAssignments = useMemo(() => {
    if (!student?.rawAssignments) return [];

    // Transform
    let data = student.rawAssignments.map(a => ({
      id: a.id,
      tugas: a.title || a.name || "-",
      kelas: a.classroom_name || a.class_name || "-",
      tanggal_upload: a.created_at ? a.created_at.split('T')[0] : "-",
      status: a.status || "pending",
      deadline: a.deadline || "-",
    }));

    // Filter by search
    if (assignmentSearch) {
      const search = assignmentSearch.toLowerCase();
      data = data.filter(a => 
        a.tugas.toLowerCase().includes(search) ||
        a.kelas.toLowerCase().includes(search) ||
        a.tanggal_upload.includes(search)
      );
    }

    // Sort
    if (assignmentSort.key) {
      data.sort((a, b) => {
        const A = String(a[assignmentSort.key]).toLowerCase();
        const B = String(b[assignmentSort.key]).toLowerCase();
        if (A < B) return assignmentSort.direction === "asc" ? -1 : 1;
        if (A > B) return assignmentSort.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    // Limit to latest 5
    return data.slice(0, assignmentLimit);
  }, [student, assignmentSearch, assignmentSort]);

  const assignmentHandlers = {
    requestSort: (key) => {
      setAssignmentSort(prev => ({
        key,
        direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
      }));
    },
  };

  const processedAttendances = useMemo(() => {
    if (!student?.rawAttendances) return [];

    let data = student.rawAttendances.map(att => ({
      id: att.id,
      tanggal: att.date || att.created_at?.split('T')[0] || "-",
      status: att.status || "unknown",
      keterangan: att.description || att.note || "-",
      journal_id: att.journal_id || "-",
    }));

    if (attendanceSearch) {
      const search = attendanceSearch.toLowerCase();
      data = data.filter(att => 
        att.tanggal.includes(search) ||
        att.status.toLowerCase().includes(search) ||
        att.keterangan.toLowerCase().includes(search)
      );
    }

    if (attendanceSort.key) {
      data.sort((a, b) => {
        const A = String(a[attendanceSort.key]).toLowerCase();
        const B = String(b[attendanceSort.key]).toLowerCase();
        if (A < B) return attendanceSort.direction === "asc" ? -1 : 1;
        if (A > B) return attendanceSort.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return data;
  }, [student, attendanceSearch, attendanceSort]);

  const attendanceTotalPages = Math.max(1, Math.ceil(processedAttendances.length / attendancePerPage));
  const paginatedAttendances = processedAttendances.slice(
    (attendancePage - 1) * attendancePerPage,
    attendancePage * attendancePerPage
  );

  const attendanceHandlers = {
    requestSort: (key) => {
      setAttendanceSort(prev => ({
        key,
        direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
      }));
    },
  };

  return {
    loading,
    student,
    
    classrooms: {
      data: paginatedClassrooms,
      total: processedClassrooms.length,
      search: classroomSearch,
      setSearch: setClassroomSearch,
      filters: classroomFilters,
      setFilters: setClassroomFilters,
      sort: classroomSort,
      page: classroomPage,
      setPage: setClassroomPage,
      totalPages: classroomTotalPages,
      perPage: classroomPerPage,
      showFilter: showClassroomFilter,
      setShowFilter: setShowClassroomFilter,
      handlers: classroomHandlers,
    },

    assignments: {
      data: processedAssignments,
      search: assignmentSearch,
      setSearch: setAssignmentSearch,
      sort: assignmentSort,
      handlers: assignmentHandlers,
    },

    attendances: {
      data: paginatedAttendances,
      total: processedAttendances.length,
      search: attendanceSearch,
      setSearch: setAttendanceSearch,
      sort: attendanceSort,
      page: attendancePage,
      setPage: setAttendancePage,
      totalPages: attendanceTotalPages,
      perPage: attendancePerPage,
      handlers: attendanceHandlers,
    },
  };
}