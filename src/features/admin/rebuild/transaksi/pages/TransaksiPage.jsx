import React, { useState } from "react";
import SearchInput from "../../../../../components/common/SearchInput";
import DataTable from "../components/DataTable";
import ActionButton from "../../../../../components/common/ActionButton";
import { FaEye } from "react-icons/fa6";
import { HiPencil } from "react-icons/hi2";
import { Trash2 } from "lucide-react";
import BreadCrumbs from "../../../../../components/common/BreadCrumbs";
import Pagination from "../../../../../components/Pagination";
import { useDeleteModal } from "../../../../../store/useDeleteModal";
import DeleteConfirmModal from "../../../../../components/DeleteConfirmModal";

export default function TransaksiPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const { openDeleteModal } = useDeleteModal();


  const transaksiData = [
    { id: 1, nama: "User A", role: "Admin" },
    { id: 2, nama: "User B", role: "User" },
    { id: 3, nama: "User C", role: "User" },
  ];

  const handleSearch = (value) => setSearchTerm(value);
  const handleClear = () => setSearchTerm("");

  const onView = (id) => console.log("view", id);
  const onEdit = (id) => console.log("edit", id);
  const onDelete = (id) => {
    openDeleteModal(async () => {
      console.log("DATA DIHAPUS ID:", id);

      // 🔥 di sini kamu bisa panggil API delete
      // await apiClient.delete(/transaksi/${id})
    });
  };

  // PAGINATION LOGIC
  const totalPages = Math.ceil(transaksiData.length / itemsPerPage);

  const paginatedData = transaksiData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="flex flex-col gap-6 max-w-7xl">
      <BreadCrumbs />

      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">

        {/* ALERT */}
        {/* <div className="bg-[#FFF8E5] border border-[#F5E6C2] text-[#B88A00] p-4 rounded-lg mb-6">
          Jika ingin melakukan cetak data, pastikan kolom "entries per page" bernilai "semua".
        </div> */}

        {/* ACTION BAR */}
        <div className="flex flex-wrap justify-between items-center mb-6 gap-3">
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium">Excel</button>
            <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium">CSV</button>
            <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium">PDF</button>
          </div>

          <div className="w-64">
            <SearchInput
              placeholder="Cari data..."
              value={searchTerm}
              onSearch={handleSearch}
              onClear={handleClear}
              size="md"
            />
          </div>
        </div>

        {/* TABLE */}
        <DataTable
          columns={[
            { label: "No", className: "w-10" },
            { label: "Nama" },
            { label: "Role" },
            { label: "Aksi", className: "text-center w-32" },
          ]}
          data={paginatedData}
          isLoading={false}
          emptyText="Data transaksi tidak tersedia."
          renderRow={(item, index) => (
            <tr key={item.id} className="border-b border-gray-300 hover:bg-gray-50">
              <td className="p-3 text-gray-600">
                {(currentPage - 1) * itemsPerPage + index + 1}
              </td>
              <td className="p-3 text-gray-600">{item.nama}</td>
              <td className="p-3 text-gray-600">{item.role}</td>

              <td className="p-3">
                <div className="flex items-center justify-center gap-2">
                  <ActionButton
                    icon={FaEye}
                    color="#2B71EB"
                    hoverBg="#E7F0FF"
                    onClick={() => onView(item.id)}
                  />

                  <ActionButton
                    icon={HiPencil}
                    color="#F0A206"
                    hoverBg="#FFF8E7"
                    onClick={() => onEdit(item.id)}
                  />

                  <ActionButton
                    icon={Trash2}
                    color="#AA494E"
                    hoverBg="#FFF1F1"
                    onClick={() => onDelete(item.id)}
                  />
                </div>
              </td>
            </tr>
          )}
        />

        {/* PAGINATION */}
        <div className="mt-9 w-full flex justify-end">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => {
              if (page >= 1 && page <= totalPages) {
                setCurrentPage(page);
              }
            }}
          />
        </div>
        <DeleteConfirmModal />

      </div>
    </div>
  );
}
