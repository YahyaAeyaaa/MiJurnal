// components/TableAbsensi.jsx
import React from "react";
import Pagination from "../../../../../../components/Pagination";
import SearchInput from "../../../../../../components/common/SearchInput";

export default function TableAbsensi({
  absSearch,
  setAbsSearch,
  sortedAbs,
  requestAbsSort,
  AbsSortIcon,
  absPage,
  absPerPage,
  setAbsPage
}) {
  return (
    <>
      <div className="mb-4 w-[260px]">
        <SearchInput
          placeholder="Cari tanggal..."
          value={absSearch}
          onSearch={setAbsSearch}
          onClear={() => setAbsSearch("")}
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#B13434] text-white text-left">
              <th className="p-3 w-16">No</th>

              <th className="p-3 cursor-pointer" onClick={() => requestAbsSort("tanggal")}>
                <div className="flex items-center gap-2">
                  Hari, Tanggal <AbsSortIcon field="tanggal" />
                </div>
              </th>

              <th className="p-3 text-center">Status Kehadiran</th>
            </tr>
          </thead>

          <tbody>
  {sortedAbs.length > 0 ? (
    sortedAbs
      .slice((absPage - 1) * absPerPage, absPage * absPerPage)
      .map((a, i) => {
        const badgeColor =
          a.status === "Hadir" ? "bg-green-100 text-green-700" :
          a.status === "Izin" ? "bg-blue-100 text-blue-700" :
          a.status === "Sakit" ? "bg-yellow-100 text-yellow-700" :
          "bg-red-100 text-red-700"; // Alpa atau lainnya

        return (
          <tr key={a.id} className="border-b border-gray-200 hover:bg-gray-50">
            <td className="p-3">{(absPage - 1) * absPerPage + i + 1}</td>

            {/* Hari + Tanggal */}
            <td className="p-3">{a.tanggal}</td>

            {/* Status Kehadiran */}
            <td className="p-3 text-center">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${badgeColor}`}>
                {a.status}
              </span>
            </td>
          </tr>
        );
      })
  ) : (
    <tr>
      <td colSpan="3" className="p-6 text-center text-gray-500">
        Tidak ada data absensi.
      </td>
    </tr>
  )}
</tbody>

        </table>
      </div>

      <div className="mt-4 flex justify-between items-center">
    <div className="text-sm text-gray-600">
      Menampilkan {(absPage - 1) * absPerPage + 1}-
      {Math.min(absPage * absPerPage, sortedAbs.length)} dari{" "}
      {sortedAbs.length} data
    </div>

    <div className="flex items-center gap-2">
      <Pagination
        currentPage={absPage}
        totalPages={Math.ceil(sortedAbs.length / absPerPage)}
        onPageChange={(p) => setAbsPage(p)}
      />
    </div>
  </div>
    </>
  );
}
