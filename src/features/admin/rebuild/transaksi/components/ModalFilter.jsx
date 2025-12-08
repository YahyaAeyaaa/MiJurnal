import { useEffect, useRef } from "react";
import { ChevronDown, X } from "lucide-react";

export default function ModalFilter({ isOpen, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        onClose();
      }
    }

    function handleEsc(e) {
      if (e.key === "Escape") onClose();
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={ref}
      className="
        absolute top-full mt-2
        bg-white rounded-xl shadow-lg
        z-[9999]
        min-w-[240px] w-[70vw] max-w-lg md:max-w-2xl p-4 md:p-6
        right-0 left-auto md:left-0 md:right-auto
        animate-fadeIn
        max-h-[80vh] overflow-y-auto
        mx-2 md:mx-0 
      "
      role="dialog"
      aria-modal="true"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Filter Data</h2>
        <button onClick={onClose} aria-label="Tutup filter">
          <X size={20} className="text-gray-500 hover:text-gray-700" />
        </button>
      </div>

      <hr className="my-4 md:my-6 border-gray-200" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
        {/* Status */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Status</label>
          <div className="relative">
            <select className="w-full border rounded-lg bg-white px-3 py-2 text-sm border-gray-300 appearance-none focus:outline-none focus:ring-2 focus:ring-primary-orange/10 focus:border-primary-orange">
              <option>Premium</option>
              <option>Basic</option>
              <option>Trial</option>
            </select>
            <ChevronDown
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
            />
          </div>
        </div>

        {/* Jenis Paket */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Jenis Paket Premium</label>
          <div className="relative">
            <select className="w-full border rounded-lg bg-white px-3 py-2 text-sm border-gray-300 appearance-none focus:outline-none focus:ring-2 focus:ring-primary-orange/10 focus:border-primary-orange">
              <option>Paket 1 Bulan</option>
              <option>Paket 3 Bulan</option>
              <option>Paket 1 Tahun</option>
            </select>
            <ChevronDown
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
            />
          </div>
        </div>

        {/* Tanggal Mulai */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Tanggal Mulai Transaksi</label>
          <input
            type="date"
            className="w-full border rounded-lg px-3 py-2 text-sm border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-orange/10 focus:border-primary-orange"
          />
        </div>

        {/* Tanggal Akhir */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Tanggal Terakhir Transaksi</label>
          <input
            type="date"
            className="w-full border rounded-lg px-3 py-2 text-sm border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-orange/10 focus:border-primary-orange"
          />
        </div>
      </div>

      <hr className="my-4 md:my-6 border-gray-200" />

      <div className="flex flex-col sm:flex-row sm:justify-between items-stretch sm:items-center gap-3">
        <button
          type="button"
          className="border border-gray-300 text-gray-700 px-5 py-2 rounded-lg text-sm hover:bg-gray-100 w-full sm:w-auto"
        >
          Reset
        </button>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={onClose}
            className="border border-gray-300 text-gray-700 px-5 py-2 rounded-lg text-sm hover:bg-gray-100 w-full sm:w-auto"
          >
            Batal
          </button>

          <button
            type="button"
            className="bg-[#AA494E] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-[#8c3d41] w-full sm:w-auto"
          >
            Terapkan
          </button>
        </div>
      </div>
    </div>
  );
}
