import React from "react";
import BreadCrumbs from "../../../../../components/common/BreadCrumbs";
import { Icon } from "@iconify/react";

export default function BankCheckout() {
  const rekening = "123 456 7890";
  const namaTujuan = "PT Humma Teknologi Indonesia";
  const nominal = 100000;

  const copyRekening = () => {
    navigator.clipboard.writeText(rekening);
    alert("Nomor rekening disalin!");
  };

  return (
    <div className="px-4 sm:px-6 lg:px-10 py-8 bg-[#F5F5F5] min-h-screen">
      <BreadCrumbs role="sekolah"
            manual={[
                { label: "Pembayaran", path: "" }
            ]} />

      {/* CARD BESAR BACKGROUND */}
      <div className="w-full bg-white rounded-2xl shadow-sm mt-5 py-12 px-4 flex flex-col items-center">

        {/* Logo MiJurnal */}
        <div className="flex items-center gap-2 mb-6">
          <img src="/images/logo.png" className="w-50 object-contain" alt="MiJurnal" />
        </div>

        {/* CARD KECIL REKENING */}
<div className="w-full max-w-md bg-white border border-[#CA2323] rounded-2xl p-8 shadow-sm">

  {/* No Rekening */}
  <p className="font-medium text-[14px] mb-2">No Rekening :</p>
  <div className="relative mb-6">
    <input
      readOnly
      value={rekening}
      className="w-full border border-[#818181] rounded-xl px-4 py-3 text-center font-semibold bg-[#F9F9F9] focus:outline-none"
    />
    <button
      onClick={copyRekening}
      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-black"
    >
      <Icon icon="mdi:content-copy" width="20" />
    </button>
  </div>

  {/* Nama Tujuan */}
  <p className="text-[11px] font-medium text-[#464646]">Nama Tujuan :</p>
  <p className="font-semibold text-[13px] text-[#464646]">{namaTujuan}</p>

  {/* Nominal */}
  <div className="mt-4">
    <p className="text-[11px] font-medium text-[#464646]">
      Nominal Yang Harus Dibayar :
    </p>
    <p className="text-[#CA2323] font-bold text-[15px]">
      Rp {nominal.toLocaleString("id-ID")}
    </p>
  </div>

  {/* Langkah Pembayaran */}
  <p className="mt-6 mb-3 font-bold text-[12px]">Langkah-Langkah Pembayaran</p>

  <div className="flex items-start">
    <ol className="text-[11px] text-[#464646] space-y-1 list-decimal ml-4">
      <li>Buka aplikasi Mobile Banking</li>
      <li>Pilih fitur transfer</li>
      <li>Pilih bank tujuan “BCA”</li>
      <li>Isi nomor rekening sesuai di atas</li>
      <li>Masukkan nominal</li>
      <li>Selesaikan pembayaran</li>
    </ol>

    {/* Logo Bank → geser kanan + dibesarkan */}
    <img
      src="/images/payment/bank/bca.png"
      className="w-24 object-contain ml-auto"
      alt="BCA"
    />
  </div>
</div>

      </div>

      {/* CARD BUTTON KEMBALI */}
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
