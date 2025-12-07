import React, { useState, useMemo } from "react";
import SearchInput from "../../../../components/common/SearchInput";
import ExportButtons from "../../../../components/common/ExportButton";
import Pagination from "../../../../components/Pagination";
import { Icon } from "@iconify/react";
import SelectField from "../../../../components/common/SelectField";
import { absenceOptions } from "../../../../helper/statusOption";
import { statusColor } from "../../../../constants/roleColors";

const ITEMS_PER_PAGE = 10;

const AbsenceTable = ({ students = [] }) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortDirection, setSortDirection] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const filteredItems = useMemo(() => {
  const q = search.toLowerCase();

  return students.filter((a) => {
        const matchSearch =
        a.name?.toLowerCase().includes(q) ||
        a.nisn?.toLowerCase().includes(q);

        const matchStatus =
        statusFilter === "" || a.status === statusFilter;

        return matchSearch && matchStatus;
    });
  }, [students, search, statusFilter]);

  const sortedItems = useMemo(() => {
    if (!sortDirection) return filteredItems;

    return [...filteredItems].sort((a, b) => {
      if (sortDirection === "asc") return a.status.localeCompare(b.status);
      if (sortDirection === "desc") return b.status.localeCompare(a.status);
      return 0;
    });
  }, [filteredItems, sortDirection]);

  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return sortedItems.slice(start, start + ITEMS_PER_PAGE);
  }, [sortedItems, currentPage]);

  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE) || 1;

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  return (
    <div className="bg-white p-8 rounded-[10px] mt-6">
      <label className="block text-lg text-[#464646] font-semibold inter flex items-center gap-2">
        <Icon icon="mingcute:task-2-fill" width="20" className="text-primary-red" />
        <span>Tabel Absensi Siswa</span>
      </label>

      <hr className="border-t border-[#C1C7CD] my-6" />

      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <SearchInput
            placeholder="Telusuri sesuatu..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            onClear={() => handleSearch("")}
            size="md"
            className="w-full md:w-[350px]"
          />
        </div>

        <div className="flex items-center gap-3">
           <SelectField
            name="status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={absenceOptions}
            placeholder="Filter Status"
            inputStyle="!mb-0"
            styleInput="h-[44px]"
            />
          <ExportButtons />
        </div>
      </div>

      <div className="rounded-lg overflow-hidden p-6">
        <div className="overflow-x-auto rounded-xl">
          <table className="w-full inter border-l border-r border-gray-200">
            <thead className="bg-[#AA494E] text-white">
              <tr>
                <th className="px-4 py-3 text-center text-[13px] font-semibold">No</th>
                <th className="px-4 py-3 text-left text-[13px] font-semibold">Nama Siswa</th>
                <th className="px-4 py-3 text-left text-[13px] font-semibold">Nomor Identitas (NISN)</th>
                <th className="px-4 py-3 text-center text-[13px] font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedItems.map((item, index) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-[13px] text-[#606060] text-center font-light">
                    {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                  </td>

                  <td className="px-4 py-3 text-[13px] font-medium text-[#606060]">
                    {item.name}
                  </td>

                  <td className="px-4 py-3 text-[13px] font-medium text-[#606060]">
                    {item.nisn || "-"}
                  </td>

                  <td
                    className={`px-4 py-3 text-[13px] font-medium text-center ${
                      statusColor[item.status] || "text-gray-600"
                    }`}
                  >
                    {item.status}
                  </td>
                </tr>
              ))}

              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center py-6 text-gray-500 text-sm">
                    Tidak ada data ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 w-full mt-8">
          <p className="text-[13px] inter font-medium text-[#8B8B8B] text-center md:text-left">
            Menampilkan {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
            {Math.min(currentPage * ITEMS_PER_PAGE, filteredItems.length)} dari {filteredItems.length} data
          </p>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    </div>
  );
};

export default AbsenceTable;
