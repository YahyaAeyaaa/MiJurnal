import { useState } from "react";
import { useNavigate } from "react-router-dom";

import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import SearchInput from "../../../../components/common/SearchInput";
import Pagination from "../../../../components/Pagination";
import ModalFilter from "../../../admin/rebuild/transaksi/components/ModalFilter";
import ExportButtons from "../../../../components/common/ExportButtons";

import SubscribeTable from "../components/SubscribeTable";
import dummyLangganan from "../data/subscribe";
import { SlidersHorizontal } from "lucide-react";

export default function SubscribePage() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const navigate = useNavigate();

  const handleView = (id) => {
    navigate(`/sekolah/riwayat-transaksi/${id}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <BreadCrumbs />
      </div>

      <div className="bg-white rounded-[10px] p-7.5">
        
        {/* Search + Filter + Export */}
        <div className="flex flex-col md:flex-row justify-between items-center w-full mb-6 gap-3">
          <div className="flex flex-row items-center gap-3 w-full md:w-auto">
            <SearchInput placeholder="Telusuri sesuatu..." size="md" />

            <button
              className="flex items-center gap-2 px-2 py-2 rounded-lg border border-[#AA494E] text-[#AA494E] 
              hover:bg-[#AA494E]/10 transition"
              onClick={() => setIsFilterOpen(true)}
            >
              <SlidersHorizontal size={18} />
            </button>

            <ModalFilter
              isOpen={isFilterOpen}
              onClose={() => setIsFilterOpen(false)}
            />
          </div>

          <ExportButtons
            onExcel={() => console.log("export excel")}
            onCsv={() => console.log("export csv")}
            onPdf={() => console.log("export pdf")}
          />
        </div>

        {/* Table */}
        <SubscribeTable
          data={dummyLangganan.map((item, idx) => ({
            ...item,
            no: idx + 1,
          }))}
          onView={handleView}
        />

        {/* Pagination */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 w-full mt-8">
          <p className="text-[13px] inter font-medium text-[#8B8B8B] text-center md:text-left">
            Menampilkan {dummyLangganan.length} data
          </p>

          <Pagination currentPage={1} totalPages={1} onPageChange={() => {}} />
        </div>
      </div>
    </div>
  );
}
