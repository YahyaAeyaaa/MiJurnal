import { useParams, useNavigate } from "react-router-dom";
import Button from "../../../../components/common/Button";
import { QRCodeSVG } from "qrcode.react";
import dummyLangganan from "../data/subscribe";

export default function DetailSubscribePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const data = dummyLangganan.find(item => item.id === Number(id));

  if (!data) {
    return <p className="text-center text-red-500 mt-10">Data tidak ditemukan</p>;
  }

  const { detail, footer } = data;

  return (
    <div className="flex flex-col items-center w-full px-4 md:px-0">

      <div className="bg-white rounded-[12px] p-4 sm:p-6 md:p-10 mt-6 shadow-sm border border-gray-200 max-w-4xl w-full">

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <img
            src="/images/logo.png"
            className="w-44 md:w-80"
          />

          <h1 className="text-3xl md:text-4xl font-bold text-black">INVOICE</h1>
        </div>

        <div className="w-full h-[4px] bg-black my-4"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 mb-8 gap-6">
          <div className="text-sm leading-6 text-black">
            <p><span className="font-bold">Nama Pembeli:</span> {detail.nama}</p>
            <p><span className="font-bold">Alamat:</span> {detail.alamat}</p>
            <p><span className="font-bold">No. Invoice:</span> {detail.invoice_no}</p>
            <p><span className="font-bold">Tanggal:</span> {detail.tanggal}</p>
          </div>

          <div className="flex justify-center md:justify-end">
            <img src="/logo.png" className="h-28 opacity-40" />
          </div>
        </div>

        <div className="border border-black overflow-auto mt-3">
        <table className="w-full border-collapse min-w-[650px]">
            <thead className="bg-[#d21f28] text-white">
            <tr>
                <th className="py-3 px-4 text-center text-sm font-semibold border-r w-[50px]">
                No.
                </th>
                <th className="py-3 px-4 text-center text-sm font-semibold border-r">
                Nama Paket
                </th>
                <th className="py-3 px-4 text-center text-sm font-semibold border-r">
                Masa Berlaku
                </th>
                <th className="py-3 px-4 text-center text-sm font-semibold border-r">
                Metode Pembayaran
                </th>
                <th className="py-3 px-4 text-center text-sm font-semibold">
                Total Tagihan
                </th>
            </tr>
            </thead>

            <tbody>
            <tr className="border-b border-black">
                <td className="py-3 px-4 text-center font-semibold border-r">1</td>
                <td className="py-3 px-4 text-center font-semibold border-r">
                {data.paket}
                </td>
                <td className="py-3 px-4 text-center font-semibold border-r">
                {detail.masa_berlaku}
                </td>
                <td className="py-3 px-4 text-center font-semibold border-r">
                {detail.metode}
                </td>
                <td className="py-3 px-4 text-center font-semibold">
                Rp {detail.total.toLocaleString("id-ID")}
                </td>
            </tr>

            {/* SUBTOTAL */}
            <tr>
                <td
                colSpan={4}
                className="py-3 px-4 text-right font-semibold border-r"
                >
                Subtotal
                </td>
                <td className="py-3 px-4 text-center font-semibold">
                Rp {detail.total.toLocaleString("id-ID")}
                </td>
            </tr>
            </tbody>
        </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 mt-10 text-xs text-gray-900 gap-8">
          <div>
            <p className="font-semibold">{footer.company}</p>
            <p>{footer.address}</p>
            <p>{footer.phone}</p>
            <p>{footer.email}</p>
          </div>

          <div className="flex flex-col items-end">
            <QRCodeSVG value={footer.qrUrl} size={96} />
            <p className="font-medium mt-2">{footer.director}</p>
            <p className="text-[10px]">{footer.directorPosition}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[10px] p-4 mt-10 shadow-sm max-w-4xl w-full">
        <div className="flex justify-end">
          <Button
            onClick={() => navigate(-1)}
            className="bg-gray-500 text-white px-6 py-2 rounded-lg"
          >
            Kembali
          </Button>
        </div>
      </div>

    </div>
  );
}
