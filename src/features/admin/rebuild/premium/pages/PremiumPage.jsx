import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DataTable from "../components/DataTable";
import ActionButton from "../../../../../components/common/ActionButton";
import { FaEye, FaPen, FaTrash } from "react-icons/fa6";
import BreadCrumbs from "../../../../../components/common/BreadCrumbs";
import Pagination from "../../../../../components/Pagination";
import { useDeleteModal } from "../../../../../store/useDeleteModal";
import DeleteConfirmModal from "../../../../../components/DeleteConfirmModal";
import SearchInput from "../../../../../components/common/SearchInput";
import { premiumData as initialPremiumData } from "../data/dummyPremiumData";

export default function PremiumPage() {
  const [premiumData, setPremiumData] = useState(initialPremiumData);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const navigate = useNavigate();
  const { openDeleteModal } = useDeleteModal();

  const filteredData = premiumData.filter((item) =>
    item.nama.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginated = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const onView = (id) => navigate(`/admin/premium/detail/${id}`);
  const onEdit = (id) => navigate(`/admin/premium/edit/${id}`);
  const onCreate = () => navigate("/admin/premium/create-premium");
  const onBack = () => navigate("/admin/dashboard");

  const onDelete = (item) => {
    openDeleteModal(item.id, () => {
      setPremiumData((prev) => prev.filter((p) => p.id !== item.id));
    });
  };

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, filteredData.length);

  return (
    <div className="flex flex-col gap-6 max-w-7xl">
      <div className="flex justify-between items-center">
        <BreadCrumbs />
        <button
          onClick={onCreate}
          className="px-4 py-2 bg-[#AA494E] text-white rounded-lg hover:opacity-90 transition"
        >
          + Buat Paket
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
        <div className="mb-6 w-full md:w-1/3">
          <SearchInput
            placeholder="Telusuri paket..."
            value={searchTerm}
            onSearch={setSearchTerm}
            onClear={() => setSearchTerm("")}
            focusColor="red"
          />
        </div>

        <DataTable
          columns={[
            { label: "No", className: "w-20" },
            { label: "Nama Paket" },
            { label: "Harga" },
            { label: "Masa Berlaku" },
            { label: "Aksi", className: "w-36 text-center" },
          ]}
          data={paginated}
          emptyText="Data paket premium tidak tersedia."
          renderRow={(item, i) => (
            <tr key={item.id} className="border-b border-gray-300 hover:bg-gray-50">
              <td className="p-3">{(currentPage - 1) * itemsPerPage + i + 1}</td>
              <td className="p-3">{item.nama}</td>
              <td className="p-3">{item.harga}</td>
              <td className="p-3">{item.masa}</td>
              <td className="p-3 text-center flex justify-center gap-2">
                <ActionButton icon={FaEye} color="#2B71EB" hoverBg="#E7F0FF" onClick={() => onView(item.id)} />
                <ActionButton icon={FaPen} color="#F1A500" hoverBg="#FFF5E5" onClick={() => onEdit(item.id)} />
                <ActionButton icon={FaTrash} color="#D22027" hoverBg="#FFE5E5" onClick={() => onDelete(item)} />
              </td>
            </tr>
          )}
        />

        <div className="mt-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-600">
            Menampilkan {startItem}-{endItem} dari {filteredData.length} data
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(p) => setCurrentPage(p)}
          />
        </div>
      </div>

      <div className="bg-white shadow-md rounded-xl p-4 flex justify-end">
        <button
          onClick={onBack}
          className="px-6 py-2 bg-[#8B8B8B] text-white hover:bg-gray-300 rounded-lg transition"
        >
          Kembali
        </button>
      </div>

      <DeleteConfirmModal />
    </div>
  );
}