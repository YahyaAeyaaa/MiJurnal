import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BreadCrumbs from "../../../../../components/common/BreadCrumbs";
import SearchInput from "../../../../../components/common/SearchInput";
import TransaksiTable from "../components/TransaksiTable";
import Pagination from "../../../../../components/Pagination";
import ModalFilter from "../components/ModalFilter";
import ExportButtons from "../../../../../components/common/ExportButtons";
import { SlidersHorizontal } from "lucide-react";
import useTransaksiList from "../hooks/useTransaksiList";

export default function TransaksiPage() {
  const navigate = useNavigate();

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const perPage = 10;

  const { data, meta, loading } = useTransaksiList({
    page,
    perPage,
  });

  const handleView = (row) => {
    navigate(`/admin/riwayat-transaksi/${row.id}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <BreadCrumbs />

      <div className="bg-white rounded-[10px] p-7.5">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-3">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <SearchInput placeholder="Telusuri sesuatu..." size="md" />

            <button
              className="px-2 py-2 border border-[#AA494E] text-[#AA494E] rounded-lg hover:bg-[#AA494E]/10"
              onClick={() => setIsFilterOpen(true)}
            >
              <SlidersHorizontal size={18} />
            </button>

            <ModalFilter
              isOpen={isFilterOpen}
              onClose={() => setIsFilterOpen(false)}
            />
          </div>

          <ExportButtons />
        </div>

        {/* Table */}
        <TransaksiTable
          loading={loading}
          data={data.map((item, idx) => ({
            id: item.id,
            no: (page - 1) * perPage + idx + 1,
            nama: item.customer_name,
            tanggal: item.created_at,
            total: item.amount,
            status: item.status,
            paket: item.order_items?.[0]?.name ?? "-",
          }))}
          onView={handleView}
        />

        {/* Pagination */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-8 gap-3">
          <p className="text-[13px] text-[#8B8B8B]">
            Menampilkan {meta?.from ?? 0}–{meta?.to ?? 0} dari {meta?.total ?? 0} data
          </p>

          <Pagination
            currentPage={meta?.current_page ?? page}
            totalPages={meta?.last_page ?? 1}
            onPageChange={setPage}
          />
        </div>
      </div>
    </div>
  );
}
