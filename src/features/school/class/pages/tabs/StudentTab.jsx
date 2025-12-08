import { useState, useEffect } from "react";
import SearchInput from "../../../../../components/common/SearchInput";
import ExportButtons from "../../../../../components/common/ExportButton";
import Pagination from "../../../../../components/Pagination";
import ActionButton from "../../../../../components/common/ActionButton";
import { FaEye } from "react-icons/fa6";
import Button from "../../../../../components/common/Button";
import { useNavigate } from "react-router-dom";

export default function StudentTab({ classId, students = [] }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [items, setItems] = useState([]);

  const ITEMS_PER_PAGE = 10;
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setItems(students || []);
    }, [classId, students]);

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);

  const paginatedItems = filteredItems.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="mb-6">
      <div className="bg-white p-8 rounded-[10px]">

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <SearchInput
            placeholder="Cari siswa..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            onClear={() => setSearch("")}
            className="w-full md:w-[350px]"
          />

          <ExportButtons />
        </div>

        <hr className="border-t border-[#C1C7CD] my-4" />

        <div className="overflow-x-auto rounded-xl inter">
          <table className="w-full border-l border-r border-gray-200">
            <thead className="bg-[#AA494E] text-white">
              <tr>
                <th className="px-4 py-3 text-center text-[13px] font-medium">No</th>
                <th className="px-4 py-3 text-left text-[13px] font-medium">Gambar Profil</th>
                <th className="px-4 py-3 text-left text-[13px] font-medium">Nama Siswa</th>
                <th className="px-4 py-3 text-left text-[13px] font-medium">Nomor Identitas (NISN)</th>
                <th className="px-4 py-3 text-center text-[13px] font-medium">Aksi</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedItems.map((item, index) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  
                  <td className="px-4 py-4 text-[13px] text-[#606060] text-center font-light">
                    {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                  </td>

                  <td className="px-4 py-4">
                    <img 
                      src={item.photo}
                      alt={item.name}
                      className="w-[70px] h-[70px] rounded-[15px] object-cover"
                    />
                  </td>

                  <td className="px-4 py-4 text-[13px] text-[#606060]">
                    {item.name}
                  </td>

                  <td className="px-4 py-4 text-[13px] text-[#606060]">
                    {item.nisn}
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center justify-center gap-2">
                    <ActionButton
                      icon={FaEye}
                      color="#2B71EB"
                      hoverBg="#E7F0FF"
                      size={17}
                      onClick={() => console.log("View", item.id)}
                    />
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
          <p className="text-[13px] text-[#8B8B8B] text-center md:text-left">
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

      <div className="flex bg-white p-4 rounded-[10px] justify-end mt-4">
        <Button
          onClick={() => navigate(-1)}
          className="bg-[#8B8B8B] text-[13px] font-bold rounded-lg hover:bg-gray-500 text-white"
        >
          Kembali
        </Button>
      </div>
    </div>
  );
}
