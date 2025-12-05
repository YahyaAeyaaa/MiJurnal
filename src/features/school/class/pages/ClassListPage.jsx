import React, { useState } from "react";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import SearchInput from "../../../../components/common/SearchInput";
import SelectField from "../../../../components/common/SelectField";
import ClassCard from "../../../../components/ClassCard";
import classListData from "../data/class.json";
import Pagination from "../../../../components/Pagination";
import { useNavigate } from "react-router-dom";

const ClassListPage = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate()

  const ITEMS_PER_PAGE = 6; 

  const filteredClass = classListData.filter((item) => {
    const matchSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.teacher.toLowerCase().includes(search.toLowerCase());

    const matchFilter = filter ? item.teacher === filter : true;

    return matchSearch && matchFilter;
  });

  const totalPages = Math.ceil(filteredClass.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentData = filteredClass.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleFilter = (value) => {
    setFilter(value);
    setCurrentPage(1);
  };

  return (
    <div>
      <BreadCrumbs role="sekolah" />
      <hr className="border-t border-[#C1C7CD] my-6" />

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <SearchInput
          placeholder="Tuliskan sesuatu..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          onClear={() => handleSearch("")}
          size="md"
          className="w-full md:w-[350px]"
        />

        <div className="w-full md:w-[180px]">
          <SelectField
            name="filterGuru"
            value={filter}
            onChange={(e) => handleFilter(e.target.value)}
            placeholder="Filter Guru"
            options={[
              { value: "Albus Dumbledore", label: "Albus Dumbledore" },
              { value: "Severus Snape", label: "Severus Snape" },
              { value: "McGonagall", label: "McGonagall" },
            ]}
            styleInput="text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentData.map((item) => (
          <ClassCard
            key={item.id}
            image={item.image}
            kodeKelas={item.kodeKelas}
            title={item.title}
            teacher={item.teacher}
            siswa={item.students.length}
            tugas={item.tugas.length}
            jurnal={item.jurnal.length}
            onDetail={() => navigate(`/sekolah/kelas/${item.id}`)}
          />
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-3 w-full mt-8">

        <p className="text-[13px] inter font-medium text-[#8B8B8B] text-center md:text-left">
          Menampilkan {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
          {Math.min(currentPage * ITEMS_PER_PAGE, filteredClass.length)}
          { " " }dari {filteredClass.length} data
        </p>
        
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default ClassListPage;
