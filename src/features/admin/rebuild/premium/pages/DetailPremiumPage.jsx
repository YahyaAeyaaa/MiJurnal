import React from "react";
import { useNavigate } from "react-router-dom";
import BreadCrumbs from "../../../../../components/common/BreadCrumbs";
import PremiumCard from "../components/PremiumCard";
import { premiumDetailData } from "../data/dummyPremiumDetail";

export default function DetailPremiumPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto flex flex-col gap-6">
      {/* Breadcrumbs */}
      <BreadCrumbs />

      {/* Card Detail Paket */}
      <PremiumCard
        title={premiumDetailData.title}
        subtitle={premiumDetailData.subtitle}
        description={premiumDetailData.description}
        price={premiumDetailData.price}
        features={premiumDetailData.features}
      />

      {/* Card Tombol Kembali */}
      <div className="bg-white shadow-md rounded-xl p-4 flex justify-end">
        <button
          type="button"
          onClick={() => navigate("/admin/premium")}
          className="px-6 py-2 bg-[#8B8B8B] text-white rounded-lg hover:bg-gray-300 transition"
        >
          Kembali
        </button>
      </div>
    </div>
  );
}