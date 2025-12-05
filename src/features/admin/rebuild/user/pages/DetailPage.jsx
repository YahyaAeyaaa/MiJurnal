import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import BreadCrumbs from "../../../../../components/common/BreadCrumbs";
import { Icon } from "@iconify/react";
import CircleStat from "../components/CircleStat";
import DetailRow from "../components/DetailRow";
import userData from "../data/userData";

/* Main Page */
export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = userData.find((u) => u.id === Number(id));

  if (!user) {
    return <div className="p-10 text-red-500">User tidak ditemukan</div>;
  }

  const isTeacher = user.role === "Pengajar";
  const isStudent = user.role === "Siswa";

  const renderRole = (role) => {
    const colors = {
      Pengajar: "bg-[#FFEAEB] text-[#CA2323]",
      Siswa: "bg-[#ECF2FF] text-[#5D87FF]",
    };

    return (
      <span
        className={`px-3 py-1 font-bold text-xs rounded-lg ${colors[role]}`}
      >
        {role}
      </span>
    );
  };

  return (
    <div className="max-w-7xl flex flex-col gap-6">
      <BreadCrumbs />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* PROFILE CARD */}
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
              {renderRole(user.role)}

              <span
                className={`px-3 py-1 text-xs font-bold rounded-lg inline-flex items-center gap-1 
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
            </div>

            <p className="text-xs text-gray-500 mt-4">Masa Berlaku:</p>
            <p className="text-sm font-bold">{user.tanggal}</p>
          </div>
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Data Diri */}
          <div className="bg-white shadow-md rounded-xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <Icon
                icon="material-symbols:info-outline"
                className="text-[#CA2323] text-xl"
              />
              <h3 className="font-semibold text-lg">Data Diri Pengguna</h3>
            </div>

            <div className="w-full h-[1px] bg-gray-200 mb-6"></div>

            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <DetailRow label="Nama Pengguna" value={user.nama} />
              <DetailRow
                label="Nomor Identitas (NISN/NIP)"
                value="1234567890"
              />
              <DetailRow label="Email" value={user.email} />
              <DetailRow label="Tanggal Lahir" value={user.ttl} />
              <DetailRow label="Jenis Kelamin" value="Laki-Laki" />
              <DetailRow label="Role" value={user.role} />
              <DetailRow label="Alamat" value={user.alamat} span />
            </div>
          </div>

          {/* Koneksi Pengguna */}
          <div className="bg-white shadow-md rounded-xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <Icon
                icon="fa6-solid:users-rectangle"
                className="text-[#CA2323] text-xl"
              />
              <h3 className="font-semibold text-lg">Koneksi Pengguna</h3>
            </div>

            <div className="w-full h-[1px] bg-gray-200 mb-6"></div>

            <div className="flex gap-6 flex-wrap justify-center">
  {Object.entries(user.stats).map(([key, val]) => (
    <CircleStat key={key} type={key} value={val} />
  ))}
</div>
          </div>

          {/* BUTTON BACK */}
          <div className="bg-white shadow-md rounded-xl p-4 flex justify-end">
            <button
              className="px-6 py-2 bg-[#8B8B8B] text-white hover:bg-gray-300 rounded-lg"
              onClick={() => navigate(-1)}
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
