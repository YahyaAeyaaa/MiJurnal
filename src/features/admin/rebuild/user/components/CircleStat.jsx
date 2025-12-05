import React from "react";

export default function CircleStat({ type, value }) {
  const config = {
    kelas: {
      color: "#FEEAEA",
      text: "#CA2323",
      label: "Banyak Kelas Yang Diajar",
    },
    siswa: {
      color: "#FFF4D9",
      text: "#E6AA14",
      label: "Banyak Siswa Yang Tergabung Pada Kelas",
    },
    tugas: {
      color: "#E7F5F0",
      text: "#15803D",
      label: "Banyak Tugas Yang Dibuat",
    },
    jurnal: {
      color: "#EAF0FF",
      text: "#4F46E5",
      label: "Banyak Jurnal Yang Dibuat",
    },
    mapel: {
      color: "#FEEAEA",
      text: "#CA2323",
      label: "Tergabung Pada Banyak Mapel",
    },
  };

  const { color, text, label } = config[type] || {};

  return (
    <div className="flex flex-col items-center text-center w-28">
      <div
        className="w-24 h-24 rounded-full flex justify-center items-center"
        style={{ backgroundColor: color }}
      >
        <p className="text-2xl font-bold" style={{ color: text }}>
          {value}
        </p>
      </div>
      <p className="text-xs mt-2 leading-tight text-[#464646]">{label}</p>
    </div>
  );
}