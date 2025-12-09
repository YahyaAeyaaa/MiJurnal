import { Icon } from "@iconify/react";
import { useNavigate, useParams } from "react-router-dom";
import BreadCrumbs from "../../../../../components/common/BreadCrumbs";
import usePremiumDetail from "../hooks/usePremiumDetail";

export default function CheckoutPremium() {
  const navigate = useNavigate();
  const { id } = useParams();

  const { data: packageDetail, loading, error } = usePremiumDetail(id);

  const EWALLET_OPTIONS = [
    { name: "QRIS", logo: "/images/payment/e-wallet/QRIS.png" },
    { name: "Gopay", logo: "/images/payment/e-wallet/gopay.png" },
    { name: "Dana", logo: "/images/payment/e-wallet/Dana.png" },
    { name: "OVO", logo: "/images/payment/e-wallet/ovo.png" },
    { name: "LinkAja", logo: "/images/payment/e-wallet/linkaja.png" },
  ];

  const BANK_OPTIONS = [
    { name: "Bank Central Indonesia", short: "BCA", logo: "/images/payment/bank/bca.png" },
    { name: "Bank Negara Indonesia", short: "BNI", logo: "/images/payment/bank/bni.png" },
    { name: "Bank Rakyat Indonesia", short: "BRI", logo: "/images/payment/bank/bri.png" },
    { name: "Bank Mandiri", short: "Mandiri", logo: "/images/payment/bank/mandiri.png" },
  ];

  // Loading & Error States
  if (!id) return <p className="p-10">Memuat paket...</p>;
  if (loading) return <p className="p-10">Loading paket...</p>;
  if (error) return <p className="text-red-500 p-10">Error: {error}</p>;
  if (!packageDetail) return <p className="p-10">Data paket tidak ditemukan</p>;

  return (
    <div className="px-10 py-10 bg-[#FAFAFA] min-h-screen flex flex-col gap-6">
      <BreadCrumbs />

      <div className="flex flex-col lg:flex-row gap-8">
        {/* LEFT — Checkout Form */}
        <div className="flex-1 bg-white rounded-2xl p-8 shadow-sm border border-[#E8E8E8]">
          {/* Top Card Title */}
          <div className="flex justify-between items-center border-b border-[#E8E8E8] pb-2">
            <h2 className="font-bold text-[20px] text-[#000405]">Checkout</h2>
            <button
              className="text-[#818181] text-[12px] font-medium underline"
              onClick={() => navigate(-1)}
            >
              Ubah Paket
            </button>
          </div>

          {/* Package Box */}
          <div className="border border-[#E7E7E7] rounded-2xl p-5 mt-5 shadow-sm bg-[#FFFDFD] flex justify-between">
            <div className="flex gap-3">
              <img src="/logo.png" alt="logo" className="w-12 h-12 object-contain rounded-full" />
              <div>
                <p className="font-bold text-[18px] text-[#CA2323] leading-none mt-0.5">
                  {packageDetail.name}
                </p>
                <p className="text-[13px] text-[#555] mt-1">Untuk pengguna setia MiJurnal</p>

                <div className="mt-4 space-y-5 relative">
                  <div className="flex items-start gap-3 relative">
                    <span className="w-3 h-3 rounded-full bg-[#7D7D7D] mt-[2px]" />
                    <div className="absolute left-[5px] top-[14px] w-[2px] h-[30px] bg-[#C4C4C4]" />
                    <p className="text-[14px] text-[#3F3F3F] font-bold">
                      Berlaku Mulai: <span className="font-medium">Hari ini</span>
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-3 h-3 rounded-full bg-[#4A4A4A] mt-[2px]" />
                    <p className="text-[14px] text-[#3F3F3F] font-bold">
                      Berakhir Pada: <span className="font-medium">30 Januari 2026</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-right">
              <p className="text-[#CA2323] font-bold text-[20px] leading-tight">
                Rp.{Number(packageDetail.price).toLocaleString("id-ID")}
              </p>
              <p className="text-[13px] text-[#777]">{packageDetail.duration}</p>
            </div>
          </div>

          {/* Payment Method */}
          <h3 className="mt-8 font-bold text-[20px] text-[#000405]">Metode Pembayaran</h3>
          <div className="grid grid-cols-2 gap-6 mt-4">
            {/* E-Wallet */}
            <div>
              <p className="text-[12px] text-[#464646] mb-3 font-medium">E-Wallet</p>
              {EWALLET_OPTIONS.map((e, i) => (
                <label
                  key={i}
                  className="flex items-center gap-3 px-4 py-2 border border-[#E0E0E0] rounded-xl mb-2 cursor-pointer hover:border-[#D3322A] transition"
                >
                  <input type="radio" name="payment" value={e.name} className="accent-[#CA2323]" />
                  <img src={e.logo} alt={e.name} className="w-6 h-6 object-contain" />
                  <span className="text-[14px]">{e.name}</span>
                </label>
              ))}
            </div>

            {/* Bank Transfer */}
            <div>
              <p className="text-[12px] text-[#464646] mb-3 font-medium">Transfer Bank :</p>
              {BANK_OPTIONS.map((bank, i) => (
                <label
                  key={i}
                  className="flex items-center gap-3 px-4 py-2 border border-[#E0E0E0] rounded-xl mb-2 cursor-pointer hover:border-[#D3322A] transition"
                >
                  <input type="radio" name="payment" value={bank.short} className="accent-[#CA2323]" />
                  <img src={bank.logo} alt={bank.name} className="w-7 h-7 object-contain" />
                  <span className="text-[14px]">{bank.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Description / Benefits */}
          <div className="mt-8">
            <h3 className="font-bold text-[16px] text-[#000405] mb-2">Deskripsi</h3>
            <div
              className="text-[14px] text-[#555] prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: packageDetail.description }}
            />

            <h3 className="font-bold text-[16px] text-[#000405] mt-4 mb-2">Manfaat</h3>
            <div
              className="text-[14px] text-[#555] prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: packageDetail.benefits }}
            />
          </div>
        </div>

        {/* RIGHT — Summary Card */}
        <div className="w-full lg:w-[340px] bg-white rounded-2xl p-6 shadow-sm border border-[#E8E8E8] h-fit">
          <h3 className="font-bold text-[18px] text-[#000405] pb-3 border-b border-[#E8E8E8]">
            Ringkasan
          </h3>

          <div className="mt-4">
            <p className="text-[12px] text-[#000405] font-medium">Item</p>
            <div className="flex items-center gap-3 mt-2">
              <img src="/logo.png" className="w-12 h-12 rounded-full object-contain" />
              <div>
                <p className="font-bold text-[15px] text-[#000]">{packageDetail.name}</p>
                <p className="text-[#CA2323] text-[14px] font-bold">
                  Rp {Number(packageDetail.price).toLocaleString("id-ID")} / {packageDetail.duration}
                </p>
              </div>
            </div>
          </div>

          <button className="mt-5 bg-[#AA494E] hover:bg-[#B7281F] duration-200 text-white w-full py-3 rounded-xl font-semibold text-[15px] flex items-center justify-center gap-2">
            <Icon icon="mingcute:card-pay-fill" />
            Bayar Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}