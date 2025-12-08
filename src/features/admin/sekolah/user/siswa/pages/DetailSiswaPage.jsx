// DetailSiswaPage.jsx
import React, { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BreadCrumbs from "../../../../../../components/common/BreadCrumbs";
import { Icon } from "@iconify/react";
import DetailRow from "../../../../rebuild/user/components/DetailRow";
import studentData from "../data/studentData";
import studentClasses from "../data/studentClasses";
import studentTasks from "../data/studentTasks";
import studentAbsensi from "../data/studentAbsensi";

import SmallTable from "../components/SmallTable";
import TableKelas from "../components/TableKelas";
import TableTugas from "../components/TableTugas";
import TableAbsensi from "../components/TableAbsensi";
import FilterKelasSiswa from "../components/FilterKelasSiswa";

function RoleBadge({ role }) {
  return (
    <span className="px-3 py-1 text-xs font-bold bg-[#FFEAEB] text-[#CA2323] rounded-lg">
      {role}
    </span>
  );
}

function StatusBadge({ status }) {
  return (
    <span
      className={`px-3 py-[3px] text-xs font-bold rounded-lg inline-flex items-center gap-1 
        ${status === "Premium" ? "bg-[#FEF5E5] text-[#E45E14]" : "bg-[#F2F2F7] text-[#5E5E5E]"}`}
    >
      {status === "Premium" && <Icon icon="material-symbols:crown" className="text-[#E45E14] text-base" />}
      {status}
    </span>
  );
}

export default function DetailSiswaPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = studentData.find((s) => s.id === Number(id)) || studentData[0];

  // ----- Classes (search / filter / sort / paginate)
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({ start: "", end: "" });
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "asc" });
  const [page, setPage] = useState(1);
  const perPage = 6;

  const requestSort = (key) =>
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));

  const SortIcon = ({ field }) =>
    sortConfig.key !== field ? (
      <Icon icon="mingcute:arrow-down-line" className="text-white" />
    ) : sortConfig.direction === "asc" ? (
      <Icon icon="mingcute:arrow-down-line" className="text-white" />
    ) : (
      <Icon icon="mingcute:arrow-up-line" className="text-white" />
    );

  const filteredClasses = studentClasses.filter((c) => {
    const matchSearch = c.nama_kelas.toLowerCase().includes(searchTerm.toLowerCase());
    const startOK = filters.start ? c.tanggal_bergabung >= filters.start : true;
    const endOK = filters.end ? c.tanggal_bergabung <= filters.end : true;
    return matchSearch && startOK && endOK;
  });

  const sortedClasses = [...filteredClasses].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const A = String(a[sortConfig.key]).toLowerCase();
    const B = String(b[sortConfig.key]).toLowerCase();
    if (A < B) return sortConfig.direction === "asc" ? -1 : 1;
    if (A > B) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  const totalPages = Math.max(1, Math.ceil(sortedClasses.length / perPage));
  const paginatedClasses = sortedClasses.slice((page - 1) * perPage, page * perPage);
  const startIndex = sortedClasses.length === 0 ? 0 : (page - 1) * perPage + 1;
  const endIndex = Math.min(page * perPage, sortedClasses.length);

  const resetFilter = () => setFilters({ start: "", end: "" });
  const applyFilter = () => setShowFilter(false);

  // ----- Tasks (5 latest; search + sort)
  const tasksLatest = useMemo(() => studentTasks.slice(0, 5), []);
  const [taskSearch, setTaskSearch] = useState("");
  const [taskSort, setTaskSort] = useState({ key: "", direction: "asc" });

  const requestTaskSort = (key) =>
    setTaskSort((prev) => ({ key, direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc" }));

  const filteredTasks = useMemo(() => {
    const base = taskSearch
      ? studentTasks.filter((t) =>
          (t.tugas + t.kelas + t.tanggal_upload).toLowerCase().includes(taskSearch.toLowerCase())
        )
      : tasksLatest;
    return base.slice(0, 5);
  }, [taskSearch, tasksLatest]);

  const sortedTasks = useMemo(() => {
    if (!taskSort.key) return filteredTasks;
    return [...filteredTasks].sort((a, b) => {
      const A = String(a[taskSort.key]).toLowerCase();
      const B = String(b[taskSort.key]).toLowerCase();
      if (A < B) return taskSort.direction === "asc" ? -1 : 1;
      if (A > B) return taskSort.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredTasks, taskSort]);

  // ----- Absensi (search + sort + paginate)
  const [absSearch, setAbsSearch] = useState("");
  const [absSort, setAbsSort] = useState({ key: "", direction: "asc" });
  const [absPage, setAbsPage] = useState(1);
  const absPerPage = 7;

  const filteredAbs = useMemo(() => {
    return studentAbsensi.filter((r) => r.tanggal.toLowerCase().includes(absSearch.toLowerCase()));
  }, [absSearch]);

  const sortedAbs = useMemo(() => {
    if (!absSort.key) return filteredAbs;
    return [...filteredAbs].sort((a, b) => {
      const A = String(a[absSort.key]).toLowerCase();
      const B = String(b[absSort.key]).toLowerCase();
      if (A < B) return absSort.direction === "asc" ? -1 : 1;
      if (A > B) return absSort.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredAbs, absSort]);

  const requestAbsSort = (key) =>
    setAbsSort((prev) => ({ key, direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc" }));

  // ----- render
  return (
    <div className="max-w-7xl flex flex-col gap-6">
      <BreadCrumbs />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT PROFILE */}
        <div className="lg:col-span-1">
          <div className="bg-white shadow-md rounded-xl p-8 flex flex-col items-center">
            <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-[#CA2323]">
              <img src={student.foto} alt="profile" className="w-full h-full object-cover" />
            </div>

            <h2 className="text-lg font-semibold mt-4 text-center">{student.nama}</h2>

            <div className="flex gap-2 mt-2">
              <RoleBadge role={student.role} />
              <StatusBadge status={student.status} />
            </div>

            <p className="text-xs text-gray-500 mt-4">Masa Berlaku Premium</p>
            <p className="text-sm font-bold">{student.masa_premium || "-"}</p>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* DATA DIRI */}
          <div className="bg-white shadow-md rounded-xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <Icon icon="material-symbols:info-outline" className="text-[#CA2323] text-xl" />
              <h3 className="font-semibold text-lg">Data Diri Siswa</h3>
            </div>

            <div className="w-full h-[1px] bg-gray-200 mb-6" />

            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <DetailRow label="Nama Pengguna" value={student.nama} />
              <DetailRow label="Nomor Identitas (NISN/NIP)" value={student.nisn} />
              <DetailRow label="Email" value={student.email} />
              <DetailRow label="Tanggal Lahir" value={student.ttl} />
              <DetailRow label="Jenis Kelamin" value={student.jenisKelamin} />
              <DetailRow label="Role" value={student.role} />
              <DetailRow label="Alamat" value={student.alamat} span />
            </div>
          </div>

          {/* TERGABUNG DALAM KELAS */}
          <SmallTable title="Tergabung Dalam Kelas" icon="mdi:google-classroom">
            <TableKelas
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              showFilter={showFilter}
              setShowFilter={setShowFilter}
              paginatedClasses={paginatedClasses}
              requestSort={requestSort}
              SortIcon={SortIcon}
              page={page}
              perPage={perPage}
              sortedClasses={sortedClasses}
              startIndex={startIndex}
              endIndex={endIndex}
              totalPages={totalPages}
              setPage={setPage}
              navigate={navigate}
              FilterKelasSiswa={
                <FilterKelasSiswa
                  show={showFilter}
                  onClose={() => setShowFilter(false)}
                  filters={filters}
                  setFilters={setFilters}
                  onReset={resetFilter}
                  onApply={applyFilter}
                />
              }
            />
          </SmallTable>

          {/* TUGAS TERBARU */}
          <SmallTable title="Daftar Tugas Terbaru" icon="material-symbols:menu-book-outline">
            <TableTugas
              taskSearch={taskSearch}
              setTaskSearch={setTaskSearch}
              sortedTasks={sortedTasks}
              requestTaskSort={requestTaskSort}
              TaskSortIcon={({ field }) => (
                taskSort.key !== field ? (
                  <Icon icon="mingcute:arrow-down-line" className="text-white" />
                ) : taskSort.direction === "asc" ? (
                  <Icon icon="mingcute:arrow-down-line" className="text-white" />
                ) : (
                  <Icon icon="mingcute:arrow-up-line" className="text-white" />
                )
              )}
            />
          </SmallTable>

          {/* ABSENSI */}
          <SmallTable title="Daftar Absensi" icon="mdi:clipboard-text">
            <TableAbsensi
              absSearch={absSearch}
              setAbsSearch={setAbsSearch}
              sortedAbs={sortedAbs}
              requestAbsSort={requestAbsSort}
              AbsSortIcon={({ field }) =>
                absSort.key !== field ? (
                  <Icon icon="mingcute:arrow-down-line" className="text-white" />
                ) : absSort.direction === "asc" ? (
                  <Icon icon="mingcute:arrow-down-line" className="text-white" />
                ) : (
                  <Icon icon="mingcute:arrow-up-line" className="text-white" />
                )
              }
              absPage={absPage}
              absPerPage={absPerPage}
              setAbsPage={setAbsPage}
            />
          </SmallTable>

          {/* tombol kembali */}
          <div className="bg-white shadow-md rounded-xl p-4 flex justify-end">
            <button
              className="px-6 py-2 bg-[#8B8B8B] text-white rounded-lg hover:bg-gray-300"
              onClick={() => navigate(-1)}
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
