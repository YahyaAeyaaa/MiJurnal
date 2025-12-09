import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BreadCrumbs from "../../../../../components/common/BreadCrumbs";
import SearchInput from "../../../../../components/common/SearchInput";
import TransaksiTable from "../components/TransaksiTable";
import Pagination from "../../../../../components/Pagination";
import ModalFilter from "../components/ModalFilter";
import ExportButtons from "../../../../../components/common/ExportButtons";
import dummyTransaksi from "../data/dummyTransaksi";
import { SlidersHorizontal } from "lucide-react";

export default function TransaksiPage() {
  const navigate = useNavigate();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const onExcel = () => { console.log("Download Excel"); };
  const onCsv = () => { console.log("Download CSV"); };
  const onPdf = () => { console.log("Download PDF"); };

  const handleView = (id) => {
    navigate(`/admin/riwayat-transaksi/${id}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <BreadCrumbs />
      </div>

      <div className="bg-white rounded-[10px] p-7.5">
        <div className="flex flex-col md:flex-row justify-between items-center w-full mb-6 gap-3">
          <div className="flex flex-row items-center gap-3 w-full md:w-auto">
            <SearchInput
              value=""
              onChange={() => {}}
              placeholder="Telusuri sesuatu..."
              size="md"
            />
            <div className="relative">
              <button
                className="flex items-center gap-2 px-2 py-2 rounded-lg transition
                          border border-[#AA494E] text-[#AA494E] hover:bg-[#AA494E]/10 
                          flex-shrink-0"
                onClick={() => setIsFilterOpen(true)}
              >
                <SlidersHorizontal size={18} />
              </button>

              <ModalFilter
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
              />
            </div>

          </div>
            <div className="flex justify-end w-full lg:w-auto">
            <ExportButtons 
              onExcel={onExcel}
              onCsv={onCsv}
              onPdf={onPdf}
            />
          </div>
        </div>

        <TransaksiTable
          data={dummyTransaksi.map((item, idx) => ({
            id: item.id,
            no: idx + 1,
            nama: item.customer_name,
            tanggal: item.date,
            total: item.total,
            status: item.status,
            paket: item.package_name,
          }))}
          onView={handleView} 
        />


        <div className="flex flex-col md:flex-row items-center justify-between gap-3 w-full mt-8">
          <p className="text-[13px] inter font-medium text-[#8B8B8B] text-center md:text-left">
            Menampilkan 1–1 dari 1 data
          </p>

          <div className="flex justify-center md:justify-end w-full md:w-auto">
            <Pagination
              currentPage={1}
              totalPages={1}
              onPageChange={() => {}}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
