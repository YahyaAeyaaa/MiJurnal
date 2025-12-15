import React from "react";
import BreadCrumbs from "../../../../../components/common/BreadCrumbs";
import { Icon } from "@iconify/react";

export default function EwalletCheckout() {
  const nominal = 120000;

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/images/payment/qris/qris-sample.png"; 
    link.download = "qris-kode.png";
    link.click();
  };

  return (
    <div className="px-4 sm:px-6 lg:px-10 py-8 bg-[#F5F5F5] min-h-screen">
      <BreadCrumbs role="sekolah"
                  manual={[
                      { label: "Pembayaran", path: "" }
                  ]} />

      {/* WRAPPER */}
      <div className="w-full bg-white rounded-2xl shadow-sm mt-5 py-12 px-4 flex flex-col items-center">

        {/* CARD QRIS */}
        <div className="w-full max-w-md bg-white border border-[#CA2323] rounded-2xl p-10 shadow-lg flex flex-col items-center">

          {/* Logo QRIS */}
          <img
            src="/images/payment/e-wallet/QRIS.png"
            alt="QRIS"
            className="w-32 object-contain mt-[-10px] mb-1"
          />

          <p className="text-[#CA2323] font-bold mb-3 text-[22px]">Scan untuk Bayar</p>

          {/* QR CODE DUMMY */}
          <div className="w-52 h-52 bg-gray-200 rounded-md mb-4 flex items-center justify-center text-gray-500 text-sm">
            QR Code
          </div>

          {/* NMID */}
          <p className="text-[18px] text-[#000] mb-1">NMID: ID01234567890100</p>

          {/* NOMINAL */}
          <p className="text-[24px] font-bold text-black mb-4">
            Rp {nominal.toLocaleString("id-ID")}
          </p>

          <p className="text-[10px] text-center text-[#5A5A5A]">
            Kode QR dapat digunakan di platform aplikasi yang mendukung pembayaran Qris
          </p>
        </div>

        {/* BUTTON DOWNLOAD — DIPINDAH KE LUAR CARD */}
        <button
          onClick={handleDownload}
          className="w-full max-w-md mt-6 py-3 bg-[#AA494E] hover:bg-[#8e3a3f] text-white rounded-xl flex items-center justify-center gap-2 font-medium shadow"
        >
          <Icon icon="mdi:download" width="20" />
          Download
        </button>
      </div>

      {/* BUTTON KEMBALI */}
      <div className="w-full bg-white rounded-2xl shadow-sm mt-6 p-4 flex justify-end">
        <button
          onClick={() => window.history.back()}
          className="px-6 py-2 bg-[#8B8B8B] hover:bg-[#D5D5D5] rounded-xl font-medium transition text-white"
        >
          Kembali
        </button>
      </div>
    </div>
  );
}