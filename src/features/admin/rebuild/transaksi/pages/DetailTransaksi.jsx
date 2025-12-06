import { useNavigate } from "react-router-dom";
import Button from "../../../../../components/common/Button";
import { Icon } from "@iconify/react";
import { QRCodeSVG } from "qrcode.react";
import { dummyDetail } from "../data/dummyDetail";
import { dummyFooter } from "../data/dummyFooter";

export default function DetailTransaksiPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center w-full px-4 md:px-0">
      <div className="bg-white rounded-[12px] p-4 sm:p-6 md:p-10 mt-6 shadow-sm border border-gray-200 max-w-4xl w-full">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <img
            src="/images/logo.png"
            alt="Logo"
            className="w-44 md:w-80 h-auto object-contain"
          />

          <h1 className="text-3xl md:text-4xl font-bold text-black">
            INVOICE
          </h1>
        </div>

        <div className="w-full h-[4px] bg-black my-4"></div>

        {/* INTRO TEXT */}
        <div className="flex items-start gap-3 mb-6 mt-6 md:mt-10">
          <div className="w-[8px] bg-[#E7352B] min-h-[40px]"></div>
          <p className="text-sm text-gray-900 leading-relaxed">
            Invoice ini diterbitkan sebagai bukti resmi pembelian paket premium.
            Mohon lakukan pembayaran sebelum tanggal jatuh tempo dan simpan
            invoice ini sebagai arsip.
          </p>
        </div>

        {/* INFO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 mb-8 gap-4">
          <div className="text-sm leading-6 text-black">
            <p><span className="font-bold">Nama Pembeli:</span> {dummyDetail.nama}</p>
            <p><span className="font-bold">Alamat:</span> {dummyDetail.alamat}</p>
            <p><span className="font-bold">No. Invoice:</span> {dummyDetail.invoice_no}</p>
            <p><span className="font-bold">Tanggal:</span> {dummyDetail.tanggal}</p>
          </div>

          <div className="flex justify-center md:justify-end items-start">
            <img
              src="/logo.png"
              alt="Logo"
              className="h-24 md:h-32 w-auto object-contain opacity-80"
            />
          </div>
        </div>

        {/* TABEL */}
        <div className="border border-black overflow-auto mt-3">
          <table className="w-full border-collapse min-w-[600px]">
            <thead className="bg-[#d21f28] text-white">
              <tr>
                <th className="py-3 px-2 md:px-4 text-center text-sm font-semibold border-r w-10">
                  No.
                </th>
                <th className="py-3 px-2 md:px-4 text-center text-sm font-semibold border-r">
                  Nama Paket
                </th>
                <th className="py-3 px-2 md:px-4 text-center text-sm font-semibold border-r">
                  Masa Berlaku
                </th>
                <th className="py-3 px-2 md:px-4 text-center text-sm font-semibold border-r">
                  Metode Pembayaran
                </th>
                <th className="py-3 px-2 md:px-4 text-center text-sm font-semibold">
                  Rincian Tagihan
                </th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b border-black">
                <td className="py-3 px-2 md:px-4 text-center text-sm font-semibold text-gray-900 border-r">1</td>
                <td className="py-3 px-2 md:px-4 text-center text-sm font-semibold text-gray-900 border-r">{dummyDetail.paket}</td>
                <td className="py-3 px-2 md:px-4 text-center text-sm font-semibold text-gray-900 border-r">{dummyDetail.masa_berlaku}</td>
                <td className="py-3 px-2 md:px-4 text-center text-sm font-semibold text-gray-900 border-r">{dummyDetail.metode}</td>
                <td className="py-3 px-2 md:px-4 text-center text-sm font-semibold text-gray-900">
                  Rp {dummyDetail.total.toLocaleString("id-ID")}
                </td>
              </tr>

              <tr>
                <td colSpan={4} className="py-3 px-4 text-right font-semibold text-gray-900 border-r">
                  Subtotal
                </td>
                <td className="py-3 px-4 text-center text-sm font-semibold text-gray-900">
                  Rp {dummyDetail.total.toLocaleString("id-ID")}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* FOOTER */}
        <div className="grid grid-cols-1 md:grid-cols-2 mt-10 text-xs text-gray-900 gap-8">
          {/* LEFT */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Icon icon="ph:building-office-fill" width="18" />
              <p className="font-semibold">{dummyFooter.company}</p>
            </div>
            <div className="flex items-start gap-2">
              <Icon icon="mdi:location" width="18" className="mt-0.5" />
              <p className="leading-snug max-w-[260px]">{dummyFooter.address}</p>
            </div>
            <div className="flex items-center gap-2">
              <Icon icon="bi:telephone-fill" width="16" />
              <p>{dummyFooter.phone}</p>
            </div>
            <div className="flex items-center gap-2">
              <Icon icon="wpf:message" width="16" />
              <p>{dummyFooter.email}</p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col items-end"> 
            <p className="font-semibold text-xs mb-2">{dummyFooter.company}</p> 
            <div className="flex flex-col items-center text-center pr-9"> 
              <QRCodeSVG value={dummyFooter.qrUrl} size={96} className="w-24 h-24" /> 
              <p className="text-xs font-medium mt-1">{dummyFooter.director}</p>
              <div className="w-24 border-t border-gray-400 my-1"></div> 
              <p className="text-[10px] text-gray-600">{dummyFooter.directorPosition}</p> 
            </div> 
          </div> 
        </div>
      </div>

      {/* BUTTON */}
      <div className="bg-white rounded-[10px] p-4 md:p-5 mt-10 shadow-sm border border-gray-200 w-full max-w-4xl">
        <div className="flex justify-end">
          <Button
            onClick={() => navigate(-1)}
            className="bg-[#8B8B8B] text-[13px] font-bold rounded-lg px-6 py-2 hover:bg-gray-500 text-white"
          >
            Kembali
          </Button>
        </div>
      </div>
    </div>
  );
}
