import React, { useState, useMemo } from "react";
import SearchInput from "../../../../components/common/SearchInput";
import FilterButton from "../../../../components/common/FilterButton";
import Button from "../../../../components/common/Button";
import ExportButtons from "../../../../components/common/ExportButton";
import Pagination from "../../../../components/Pagination";
import { Icon } from "@iconify/react";

const ITEMS_PER_PAGE = 10;

const StudentTable = ({ students = [] }) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const filteredItems = useMemo(() => {
    return students.filter((s) => {
      const query = search.toLowerCase();
      return (
        s.name?.toLowerCase().includes(query) ||
        s.nisn?.toLowerCase().includes(query)
      );
    });
  }, [students, search]);

  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE) || 1;

  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredItems.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredItems, currentPage]);

  return (
    <div className="bg-white p-8 rounded-[10px] mt-6">

        <label className="block text-lg text-[#464646] font-semibold inter flex items-center gap-2">
            <Icon icon="mingcute:task-2-fill" width="20" className="text-primary-red" />
            <span>Tabel Nilai Siswa</span>
        </label>

        <hr className="border-t border-[#C1C7CD] my-6" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
            <div className="flex items-center gap-3 w-full md:w-auto">
                <SearchInput
                    placeholder="Tuliskan sesuatu..."
                    value={search}
                    onChange={(e) => handleSearch(e.target.value)}
                    onClear={() => handleSearch("")}
                    size="md"
                    className="w-full md:w-[350px]"
                />

                <FilterButton onClick={() => setIsFilterOpen(true)} />
            </div>

            <div className="flex items-center gap-3">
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
                    <th className="px-4 py-3 text-left text-[13px] font-semibold">Tanggal Mengumpulkan</th>
                    <th className="px-4 py-3 text-center text-[13px] font-semibold">Nilai</th>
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
                        {item.nisn}
                    </td>

                    <td className="px-4 py-3 text-[13px] font-medium text-[#606060]">
                        {item.date}
                    </td>

                    <td className="px-4 py-3 text-[13px] font-medium text-[#606060] text-center">
                        {item.score}
                    </td>
                    </tr>
                ))}

                {filteredItems.length === 0 && (
                    <tr>
                    <td colSpan={5} className="text-center py-6 text-gray-500 text-sm">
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

export default StudentTable;
