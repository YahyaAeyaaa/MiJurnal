import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BreadCrumbs from "../../../../../../components/common/BreadCrumbs";
import { Icon } from "@iconify/react";
import DetailRow from "../../../../rebuild/user/components/DetailRow";
import userData from "../../../../rebuild/user/data/userData";
import SearchInput from "../../../../../../components/common/SearchInput";
import Pagination from "../../../../../../components/Pagination";
import FilterKelasPengajar from "../components/FilterKelasPengajar";
import classesTaught from "../data/classesTaught";
import ActionButton from "../../../../../../components/common/ActionButton";
import { FaEye } from "react-icons/fa6";

export default function DetailPengajarPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = userData.find((u) => u.id === Number(id));

  const [searchTerm, setSearchTerm] = useState("");
  const [showFilter, setShowFilter] = useState(false);

  /* SORTING */
  const [sortConfig, setSortConfig] = useState({
    key: "",
    direction: "asc",
  });

  const requestSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction:
        prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const SortIcon = ({ field }) => {
    if (sortConfig.key !== field)
      return <Icon icon="mingcute:arrow-down-line" className="text-white" />;

    return sortConfig.direction === "asc" ? (
      <Icon icon="mingcute:arrow-down-line" className="text-white" />
    ) : (
      <Icon icon="mingcute:arrow-up-line" className="text-white" />
    );
  };

  /* FILTER STATE */
  const [filterValues, setFilterValues] = useState({
    tugasAwal: "",
    tugasAkhir: "",
    siswaAwal: "",
    siswaAkhir: "",
    tanggalAwal: "",
    tanggalAkhir: "",
  });

  const handleReset = () =>
    setFilterValues({
      tugasAwal: "",
      tugasAkhir: "",
      siswaAwal: "",
      siswaAkhir: "",
      tanggalAwal: "",
      tanggalAkhir: "",
    });

  const handleApply = () => setShowFilter(false);

  /* PAGINATION */
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  if (!user || user.role !== "Pengajar") {
    return <div className="p-10 text-red-500">Pengajar tidak ditemukan</div>;
  }

  /* SEARCH */
  const searched = classesTaught.filter((item) =>
    item.nama_kelas.toLowerCase().includes(searchTerm.toLowerCase())
  );

  /* SORTING PROCESS */
  const sortedData = [...searched].sort((a, b) => {
    if (!sortConfig.key) return 0;

    const fieldA = a[sortConfig.key].toString().toLowerCase();
    const fieldB = b[sortConfig.key].toString().toLowerCase();

    if (fieldA < fieldB) return sortConfig.direction === "asc" ? -1 : 1;
    if (fieldA > fieldB) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  /* PAGINATION */
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const paginated = sortedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  /* COMPONENTS */
  const RoleBadge = () => (
    <span className="px-3 py-1 text-xs font-bold bg-[#FFEAEB] text-[#CA2323] rounded-lg">
      Pengajar
    </span>
  );

  const StatusBadge = () => (
    <span
      className={`px-3 py-[3px] text-xs font-bold rounded-lg inline-flex items-center gap-1 
        ${
          user.status === "Premium"
            ? "bg-[#FEF5E5] text-[#E45E14]"
            : "bg-[#F2F2F7] text-[#5E5E5E]"
        }`}
    >
      {user.status === "Premium" && (
        <Icon
          icon="material-symbols:crown"
          className="text-[#E45E14] text-base"
        />
      )}
      {user.status}
    </span>
  );

  return (
    <div className="max-w-7xl flex flex-col gap-6">
      <BreadCrumbs />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT PROFILE */}
        <div className="lg:col-span-1">
          <div className="bg-white shadow-md rounded-xl p-8 flex flex-col items-center">
            <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-[#CA2323]">
              <img
                src={user.foto}
                alt="profile"
                className="w-full h-full object-cover"
              />
            </div>

            <h2 className="text-lg font-semibold mt-4 text-center">
              {user.nama}
            </h2>

            <div className="flex gap-2 mt-2">
              <RoleBadge />
              <StatusBadge />
            </div>

            <p className="text-xs text-gray-500 mt-4">
              Masa Berlaku Premium
            </p>
            <p className="text-sm font-bold">{user.tanggal}</p>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* DATA DIRI */}
          <div className="bg-white shadow-md rounded-xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <Icon
                icon="material-symbols:info-outline"
                className="text-[#CA2323] text-xl"
              />
              <h3 className="font-semibold text-lg">
                Data Diri Pengajar
              </h3>
            </div>

            <div className="w-full h-[1px] bg-gray-200 mb-6"></div>

            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <DetailRow label="Nama Pengajar" value={user.nama} />
              <DetailRow label="Nomor Identitas" value="1234567890" />
              <DetailRow label="Email" value={user.email} />
              <DetailRow label="Tanggal Lahir" value={user.ttl} />
              <DetailRow label="Jenis Kelamin" value="Laki-Laki" />
              <DetailRow label="Role" value={user.role} />
              <DetailRow label="Alamat" value={user.alamat} span />
            </div>
          </div>

          {/* ======================= KELAS YANG DIAJAR ======================= */}
          <div className="bg-white shadow-md rounded-xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <Icon
                icon="mdi:google-classroom"
                className="text-[#CA2323] text-xl"
              />
              <h3 className="font-semibold text-lg">
                Daftar Kelas Yang Diajar
              </h3>
            </div>

            <div className="w-full h-[1px] bg-gray-200 mb-6"></div>

            {/* ACTION BAR (SAMA SEPERTI CONTOH) */}
            <div className="flex flex-wrap justify-between items-center mb-4">
              <div className="flex gap-3 items-center">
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
            </div>

            <div className="w-full border-b mb-4"></div>

            {/* TABEL */}
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#B13434] text-white text-left">
                    <th className="p-3 w-16">No</th>

                    <th className="p-3 cursor-pointer" onClick={() => requestSort("nama_kelas")}>
                      <div className="flex items-center gap-2">
                        Nama Kelas
                        <SortIcon field="nama_kelas" />
                      </div>
                    </th>

                    <th className="p-3">Jumlah Tugas</th>
                    <th className="p-3">Jumlah Siswa</th>
                    <th className="p-3">Tanggal Dibuat</th>
                    <th className="p-3 text-center w-20">Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {paginated.length > 0 ? (
                    paginated.map((item, i) => (
                      <tr key={i} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="p-3">
                          {(currentPage - 1) * itemsPerPage + i + 1}
                        </td>

                        <td className="p-3">{item.nama_kelas}</td>
                        <td className="p-3">{item.jumlah_tugas} Tugas</td>
                        <td className="p-3">{item.jumlah_siswa} Siswa</td>
                        <td className="p-3">{item.tanggal}</td>

                        {/* ACTION BUTTON */}
                        <td className="p-3 text-center">
                          <ActionButton
                            icon={FaEye}
                            color="#1A73E8"
                            hoverBg="#E7F0FF"
                            onClick={() => navigate(`/kelas/${item.id}`)}
                          />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="p-6 text-center text-gray-500">
                        Tidak ada kelas.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* FOOTER PAGINATION */}
            <div className="mt-6 flex justify-between items-center">
              <div className="text-sm text-gray-600 ml-1">
                Menampilkan{" "}
                <span className="font-semibold">
                  {(currentPage - 1) * itemsPerPage + 1}
                </span>
                –
                <span className="font-semibold">
                  {Math.min(currentPage * itemsPerPage, sortedData.length)}
                </span>{" "}
                dari{" "}
                <span className="font-semibold">{sortedData.length}</span> data
              </div>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          </div>

          {/* BACK BUTTON */}
          <div className="bg-white shadow-md rounded-xl p-4 flex justify-end">
            <button
              className="px-6 py-2 bg-[#8B8B8B] text-white rounded-lg hover:bg-gray-300"
              onClick={() => navigate(-1)}
            >
              Kembali
            </button>
          </div>
        </div>
      </div>

      {/* MODAL FILTER */}
      {showFilter && (
        <FilterKelasPengajar
          filterValues={filterValues}
          setFilterValues={setFilterValues}
          onApply={handleApply}
          onReset={handleReset}
          onClose={() => setShowFilter(false)}
        />
      )}
    </div>
  );
}