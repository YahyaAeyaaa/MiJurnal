import React, { useState } from "react";
import { Icon } from "@iconify/react";
import SearchInput from "../../../../../../components/common/SearchInput";
import DataTable from "../../../../rebuild/user/components/DataTable";
import ActionButton from "../../../../../../components/common/ActionButton";
import { FaEye } from "react-icons/fa6";
import BreadCrumbs from "../../../../../../components/common/BreadCrumbs";
import Pagination from "../../../../../../components/Pagination";
import { useDeleteModal } from "../../../../../../store/useDeleteModal";
import DeleteConfirmModal from "../../../../../../components/DeleteConfirmModal";
import { useNavigate } from "react-router-dom";
import FilterModal from "../../components/FilterModal";
import userList from "../../../../rebuild/user/data/userList";
import ExportButtons from "../../../../rebuild/user/components/ExportButtons";

export default function PengajarPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({
    start: "",
    end: "",
  });

  const [sortConfig, setSortConfig] = useState({ key: "", direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;
  const { openDeleteModal } = useDeleteModal();
  const navigate = useNavigate();

  /* FILTER & SEARCH */
  const filteredData = userList.filter((item) => {
    if (item.role !== "Pengajar") return false;
    if (item.status !== "Premium") return false;

    const s = searchTerm.toLowerCase();
    const nameMatch = item.nama.toLowerCase().includes(s);

    const dateOK =
      (!filters.start || item.tanggal >= filters.start) &&
      (!filters.end || item.tanggal <= filters.end);

    return nameMatch && dateOK;
  });

  /* SORTING */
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

  /* ICON SORT */
  const SortIcon = ({ field }) => {
    if (sortConfig.key !== field)
      return <Icon icon="mingcute:arrow-down-line" className="text-white" />;

    return sortConfig.direction === "asc" ? (
      <Icon icon="mingcute:arrow-down-line" className="text-white" />
    ) : (
      <Icon icon="mingcute:arrow-up-line" className="text-white" />
    );
  };

  /* PAGINATION */
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const paginated = sortedData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  /* ROLE BADGE */
  const renderRole = () => {
    return (
      <span className="px-2 py-1 rounded-full text-sm font-bold bg-[#FFEAEB] text-[#CA2323]">
        Pengajar
      </span>
    );
  };

  /* STATUS BADGE */
  const renderStatus = () => {
    return (
      <span className="px-3 py-[3px] inline-flex justify-center min-w-[94px] gap-1 rounded-lg text-sm font-semibold bg-[#FEF5E5] text-[#E45E14]">
        <Icon icon="mdi:crown" className="text-[#E45E14] text-base" />
        Premium
      </span>
    );
  };

  const onView = (id) => navigate(`/admin/pengajar/${id}`);

  return (
    <div className="flex flex-col gap-6 max-w-7xl">
      <BreadCrumbs />

      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
        
        {/* ACTION BAR */}
<div className="flex flex-wrap justify-between items-center mb-6 gap-4">
  <div className="flex gap-3 items-center">
    <SearchInput
      placeholder="Cari pengajar..."
      value={searchTerm}
      onSearch={setSearchTerm}
      onClear={() => setSearchTerm("")}
    />

    <button
      className="px-3 py-2 border border-[#AA494E] text-[#AA494E] rounded-lg hover:bg-red-50 flex items-center gap-2"
      onClick={() => setShowFilter(true)}
    >
      <Icon icon="mi:filter" className="text-lg" />
    </button>
  </div>

  <ExportButtons />
</div>

{/* GARIS PEMBATAS */}
<div className="w-full border-b border-gray-300 mb-6"></div>

        {/* TABLE */}
        <DataTable
          columns={[
            { label: "No", className: "w-20" },

            {
              label: (
                <div
                  className="flex items-center gap-2 cursor-pointer"
                  onClick={() => requestSort("nama")}
                >
                  Nama Pengajar
                  <SortIcon field="nama" />
                </div>
              ),
            },

            {
              label: (
                <div
                  className="flex items-center gap-2 cursor-pointer"
                >
                  Tanggal Bergabung
                </div>
              ),
            },

            { label: "Role" },
            { label: "Status", className: "text-center" },
            { label: "Aksi", className: "w-20 text-center" },
          ]}
          data={paginated}
          emptyText="Tidak ada data pengajar."
          renderRow={(item, i) => (
            <tr key={item.id} className="border-b border-gray-300 hover:bg-gray-50">
              <td className="p-3">{(currentPage - 1) * itemsPerPage + i + 1}</td>
              <td className="p-3">{item.nama}</td>
              <td className="p-3">{item.tanggal}</td>
              <td className="p-3">{renderRole()}</td>
              <td className="p-3 text-center">{renderStatus()}</td>
              <td className="p-3 text-center">
                <ActionButton
                  icon={FaEye}
                  color="#2B71EB"
                  hoverBg="#E7F0FF"
                  onClick={() => onView(item.id)}
                />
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
  onReset={() => setFilters({ start: "", end: "", status: "" })}
/>

    </div>
  );
}