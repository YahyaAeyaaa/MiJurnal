import React, { useState } from "react";
import { Icon } from "@iconify/react";
import SearchInput from "../../../../../components/common/SearchInput";
import DataTable from "../components/DataTable";
import ActionButton from "../../../../../components/common/ActionButton";
import { FaEye } from "react-icons/fa6";
import BreadCrumbs from "../../../../../components/common/BreadCrumbs";
import Pagination from "../../../../../components/Pagination";
import { useDeleteModal } from "../../../../../store/useDeleteModal";
import DeleteConfirmModal from "../../../../../components/DeleteConfirmModal";
import { useNavigate } from "react-router-dom";
import FilterModal from "../components/FilterModal";
import userList from "../data/userList";
import ExportButtons from "../components/ExportButtons";

/* Main Page */
export default function UserPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({
    role: "",
    status: "",
    start: "",
    end: "",
  });

  const [sortConfig, setSortConfig] = useState({ key: "", direction: "asc" });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const { openDeleteModal } = useDeleteModal();
  const navigate = useNavigate();

  /* Filter & Search */

  const filteredData = userList.filter((item) => {
    const s = searchTerm.toLowerCase();
    const nameMatch = item.nama.toLowerCase().includes(s);

    const roleMatch = filters.role ? item.role === filters.role : true;
    const statusMatch = filters.status ? item.status === filters.status : true;

    const dateOK =
      (!filters.start || item.tanggal >= filters.start) &&
      (!filters.end || item.tanggal <= filters.end);

    return nameMatch && roleMatch && statusMatch && dateOK;
  });

  /* Sorting */
  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortConfig.key) return 0;

    const fieldA = a[sortConfig.key].toString().toLowerCase();
    const fieldB = b[sortConfig.key].toString().toLowerCase();

    if (fieldA < fieldB) return sortConfig.direction === "asc" ? -1 : 1;
    if (fieldA > fieldB) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  const requestSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  /* Pagination */
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const paginated = sortedData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  /* Role Badge */
  const renderRole = (role) => {
    const colors = {
      Pengajar: "bg-[#FFEAEB] text-[#CA2323]",
      Siswa: "bg-[#ECF2FF] text-[#5D87FF]",
      Sekolah: "bg-[#FEF5E5] text-[#1D9375]",
    };
    return <span className={`px-2 py-1 rounded-full text-sm font-bold ${colors[role]}`}>{role}</span>;
  };

  /* Status Badge */
  const renderStatus = (status) => {
    const colors = {
      Premium: "bg-[#FEF5E5] text-[#E45E14]",
      Basic: "bg-[#F2F2F7] text-[#5E5E5E]",
    };
    return (
      <span className={`px-3 py-[3px] inline-flex justify-center min-w-[94px] gap-1 rounded-lg text-sm font-semibold ${colors[status]}`}>
        {status === "Premium" && <Icon icon="mdi:crown" className="text-[#E45E14] text-base" />}
        {status}
      </span>
    );
  };

  const onView = (id) => navigate(`/admin/user/${id}`);

  return (
    <div className="flex flex-col gap-6 max-w-7xl">
      
      <BreadCrumbs />

      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">

        {/* ACTION BAR */}
        <div className="flex flex-wrap justify-between items-center mb-6 gap-4">

          <div className="flex gap-3 items-center">
            <SearchInput
              placeholder="Telusuri sesuatu..."
              value={searchTerm}
              onSearch={setSearchTerm}
              onClear={() => setSearchTerm("")}
            />

            {/* FILTER BUTTON */}
            <button
              className="px-3 py-2 border border-[#AA494E] text-[#AA494E] rounded-lg hover:bg-red-50 flex items-center gap-2"
              onClick={() => setShowFilter(true)}
            >
              <Icon icon="mi:filter" className="text-lg" />
            </button>
          </div>

          {/* DOWNLOAD BUTTONS */}
          <div className="flex justify-end w-full lg:w-auto">
    <ExportButtons />
  </div>
        </div>

        {/* TABLE */}
        <DataTable
          columns={[
            { label: "No", className: "w-20" },

            {
              label: (
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => requestSort("nama")}>
                  Nama Pengguna
                  <Icon icon="mingcute:arrow-down-line" className="text-white" />
                </div>
              ),
            },

            {
              label: (
                <div className="flex items-center gap-2 cursor-pointer">
                  Tanggal Bergabung
                </div>
              ),
            },

            { label: "Role" },
            { label: "Status", className: "text-center" },
            { label: "Aksi", className: "w-20 text-center" },
          ]}
          data={paginated}
          emptyText="Data pengguna tidak tersedia."
          renderRow={(item, i) => (
            <tr key={item.id} className="border-b border-gray-300 hover:bg-gray-50">
              <td className="p-3">{(currentPage - 1) * itemsPerPage + i + 1}</td>
              <td className="p-3">{item.nama}</td>
              <td className="p-3">{item.tanggal}</td>
              <td className="p-3">{renderRole(item.role)}</td>
              <td className="p-3 text-center">{renderStatus(item.status)}</td>
              <td className="p-3 text-center">
                <ActionButton icon={FaEye} color="#2B71EB" hoverBg="#E7F0FF" onClick={() => onView(item.id)} />
              </td>
            </tr>
          )}
        />

        {/* PAGINATION */}
        <div className="mt-8 flex flex-col">
          <div className="text-sm text-gray-600">
            Menampilkan {paginated.length} dari {sortedData.length} data
          </div>

          <div className="flex justify-end">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(p) => setCurrentPage(p)}
            />
          </div>
        </div>

        <DeleteConfirmModal />
      </div>

      {/* FILTER MODAL */}
      <FilterModal
  open={showFilter}
  onClose={() => setShowFilter(false)}
  filters={filters}
  setFilters={setFilters}
  onApply={() => setShowFilter(false)}
  onReset={() => setFilters({ role: "", status: "", start: "", end: "" })}
/>
    </div>
  );
}