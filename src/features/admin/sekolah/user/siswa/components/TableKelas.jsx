// components/TableKelas.jsx
import React from "react";
import Pagination from "../../../../../../components/Pagination";
import ActionButton from "../../../../../../components/common/ActionButton";
import SearchInput from "../../../../../../components/common/SearchInput";
import { FaEye } from "react-icons/fa6";
import { Icon } from "@iconify/react";

export default function TableKelas({
  searchTerm,
  setSearchTerm,
  showFilter,
  setShowFilter,
  paginatedClasses,
  requestSort,
  SortIcon,
  page,
  perPage,
  sortedClasses,
  startIndex,
  endIndex,
  totalPages,
  setPage,
  navigate,
  FilterKelasSiswa
}) {
  return (
    <>
      {/* SEARCH + FILTER */}
      <div className="flex items-center mb-4 flex-wrap gap-3">
        <SearchInput
          placeholder="Telusuri sesuatu..."
          value={searchTerm}
          onSearch={setSearchTerm}
          onClear={() => setSearchTerm("")}
        />

        <button
          onClick={() => setShowFilter(true)}
          className="px-3 py-2 border border-[#AA494E] text-[#AA494E] rounded-lg hover:bg-red-50 flex items-center gap-2"
        >
          <Icon icon="mi:filter" className="text-lg" />
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#B13434] text-white text-left">
              <th className="p-3 w-16">No</th>

              {/* Sort Nama Kelas */}
              <th className="p-3 cursor-pointer" onClick={() => requestSort("nama_kelas")}>
                <div className="flex items-center gap-2">
                  Nama Kelas
                  <SortIcon field="nama_kelas" />
                </div>
              </th>

              {/* Sort Tanggal Bergabung */}
              <th className="p-3 cursor-pointer" onClick={() => requestSort("tanggal_bergabung")}>
                <div className="flex items-center gap-2">
                  Tanggal Bergabung
                  <SortIcon field="tanggal_bergabung" />
                </div>
              </th>

              <th className="p-3 text-center w-20">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {paginatedClasses.length > 0 ? (
              paginatedClasses.map((c, i) => (
                <tr key={c.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-3">{(page - 1) * perPage + i + 1}</td>
                  <td className="p-3">{c.nama_kelas}</td>
                  <td className="p-3">{c.tanggal_bergabung}</td>
                  <td className="p-3 text-center">
                    <ActionButton
                      icon={FaEye}
                      color="#1A73E8"
                      hoverBg="#E7F0FF"
                      onClick={() => navigate(`/kelas/${c.id}`)}
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="p-6 text-center text-gray-500">
                  Tidak ada kelas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="mt-4 flex justify-between items-center">
        <div className="text-sm text-gray-600">
          Menampilkan {startIndex}-{endIndex} dari {sortedClasses.length} data
        </div>

        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      </div>

      {FilterKelasSiswa}
    </>
  );
}
