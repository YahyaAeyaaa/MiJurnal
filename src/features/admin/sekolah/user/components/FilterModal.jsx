import React from "react";

export default function FilterModal({
  open,
  onClose,
  filters,
  setFilters,
  onApply,
  onReset,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl p-6 w-[450px] shadow-lg animate-fadeIn">

        {/* Title */}
        <h2 className="text-lg font-bold mb-3">Filter Data</h2>
        <hr className="border-gray-300 mb-4" />

        {/* STATUS */}
        <label className="text-sm font-semibold">Status</label>
        <select
          value={filters.status}
          onChange={(e) =>
            setFilters((f) => ({ ...f, status: e.target.value }))
          }
          className="w-full mt-1 mb-4 border border-gray-300 p-2 rounded-lg"
        >
          <option value="">Semua</option>
          <option value="Basic">Basic</option>
          <option value="Premium">Premium</option>
        </select>

        {/* DATE ROW */}
        <div className="grid grid-cols-2 gap-4">

          <div>
            <label className="text-sm font-semibold">
              Tanggal Mulai Bergabung
            </label>
            <input
              type="date"
              value={filters.start}
              onChange={(e) =>
                setFilters((f) => ({ ...f, start: e.target.value }))
              }
              className="w-full mt-1 border border-gray-300 p-2 rounded-lg"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">
              Tanggal Terakhir Bergabung
            </label>
            <input
              type="date"
              value={filters.end}
              onChange={(e) =>
                setFilters((f) => ({ ...f, end: e.target.value }))
              }
              className="w-full mt-1 border border-gray-300 p-2 rounded-lg"
            />
          </div>
        </div>

        {/* BUTTONS */}
        <div className="flex justify-between mt-6">
          <button
            onClick={onReset}
            className="px-4 py-2 border rounded-lg"
          >
            Reset
          </button>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 border rounded-lg"
            >
              Batal
            </button>

            <button
              onClick={onApply}
              className="px-4 py-2 bg-[#AA494E] text-white rounded-lg"
            >
              Terapkan
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
