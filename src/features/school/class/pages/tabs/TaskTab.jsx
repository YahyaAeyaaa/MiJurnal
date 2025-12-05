import { useState, useEffect } from "react";
import SearchInput from "../../../../../components/common/SearchInput";
import FilterButton from "../../../../../components/common/FilterButton";
import ExportButtons from "../../../../../components/common/ExportButton";
import ActionButton from "../../../../../components/common/ActionButton";
import Pagination from "../../../../../components/Pagination";
import Button from "../../../../../components/common/Button";
import { FilterDate } from "../../components/FilterDate";
import { FaEye } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
export default function TasksTab({ classId, tugas }) {
  const [search, setSearch] = useState("");
  const [items, setItems] = useState([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const navigate = useNavigate()

  const ITEMS_PER_PAGE = 10;
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setItems(tugas || []);
  }, [classId, tugas]);


  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);

  const paginatedItems = filteredItems.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1); 
  };

  return (
    <div className="mb-6">
      <div className="bg-white p-8 rounded-[10px]">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <div className="flex items-center gap-3">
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

        <hr className="border-t border-[#C1C7CD] my-4" />

        <div className="rounded-lg  overflow-hidden p-6">
          <div className="overflow-x-auto rounded-xl">
            <table className="w-full inter border-l border-r border-gray-200">
              <thead className="bg-[#AA494E] text-white">
                <tr>
                  <th className="px-4 py-3 text-left text-[13px] font-semibold">No</th>
                  <th className="px-4 py-3 min-w-[230px] text-left text-[13px] font-semibold">Judul Tugas</th>
                  <th className="px-4 py-3 text-left text-[13px] font-semibold">Deskripsi</th>
                  <th className="px-4 py-3 min-w-[200px] text-left text-[13px] font-semibold">Tanggal Dibuat</th>
                  <th className="px-4 py-3 min-w-[200px] text-center text-[13px] font-semibold">Aksi</th>
                </tr>
              </thead>

              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedItems.map((item, index) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-[13px] text-[#606060] text-center font-light">
                      {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                    </td>

                    <td className="px-4 py-3 text-[13px] text-[#606060]">{item.title}</td>

                    <td className="px-4 py-3 text-[13px] text-[#606060]">{item.description}</td>

                    <td className="px-4 py-3 text-[13px] text-[#606060]">{item.date}</td>

                    <td className="px-4 py-3 text-[13px] text-[#606060]">
                      <div className="flex justify-center items-center gap-2">
                      <ActionButton
                        icon={FaEye}
                        color="#2B71EB"
                        hoverBg="#E7F0FF"
                        size={17}
                        onClick={() => navigate(`/sekolah/kelas/${classId}/tugas/${item.id}`)}
                      />
                      <Button
                        className="bg-[#F0F5FF] inter text-[#0059FF] hover:bg-[#923E43] border border-[#0059FF] rounded-[7px] font-medium text-[10px]"
                      >
                        Export Nilai
                      </Button>
                      </div>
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
              {Math.min(currentPage * ITEMS_PER_PAGE, filteredItems.length)} dari{" "}
              {filteredItems.length} data
            </p>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>
      </div>

      <div className="flex bg-white p-4 rounded-[10px] justify-end mt-4">
        <Button
          onClick={() => navigate(-1)}
          className="bg-[#8B8B8B] text-[13px] font-bold rounded-lg hover:bg-gray-500 text-white"
        >
          Kembali
        </Button>
      </div>

      <FilterDate
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApplyFilter={(filters) => {
          console.log("Filters applied:", filters);
          setIsFilterOpen(false);
        }}
        onResetFilter={() => console.log("Reset filter")}
      />
    </div>
  );
}
