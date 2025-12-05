import React from "react";

export default function FilterModal({ open, onClose, filters, setFilters, onApply, onReset }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl p-6 w-[420px] shadow-lg">
        
        <h2 className="text-lg font-bold mb-2">Filter Data</h2>
        {/* Garis pembatas */}
        <hr className="border-t border-gray-300 mb-4" />

        <div className="flex gap-4">
          {/* KIRI */}
          <div className="w-1/2">
            <label className="text-sm font-semibold">Role</label>
            <select
              value={filters.role}
              onChange={(e) => setFilters((f) => ({ ...f, role: e.target.value }))}
              className="w-full mt-1 mb-4 border p-2 rounded-lg"
            >
              <option value="">Semua</option>
              <option value="Pengajar">Pengajar</option>
              <option value="Siswa">Siswa</option>
              <option value="Sekolah">Sekolah</option>
            </select>

            <label className="text-sm font-semibold">Tanggal mulai bergabung</label>
            <input
              type="date"
              value={filters.start}
              onChange={(e) => setFilters((f) => ({ ...f, start: e.target.value }))}
              className="w-full mt-1 mb-4 border p-2 rounded-lg"
            />
          </div>

          {/* KANAN */}
          <div className="w-1/2">
            <label className="text-sm font-semibold">Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}
              className="w-full mt-1 mb-4 border p-2 rounded-lg"
            >
              <option value="">Semua</option>
              <option value="Premium">Premium</option>
              <option value="Basic">Basic</option>
            </select>

            <label className="text-sm font-semibold">Tanggal terakhir bergabung</label>
            <input
              type="date"
              value={filters.end}
              onChange={(e) => setFilters((f) => ({ ...f, end: e.target.value }))}
              className="w-full mt-1 mb-4 border p-2 rounded-lg"
            />
          </div>
        </div>

        <div className="flex justify-between mt-4">
          <button className="px-4 py-2 border rounded-lg" onClick={onReset}>
            Reset
          </button>

          <div className="flex gap-3">
            <button className="px-4 py-2 border rounded-lg" onClick={onClose}>
              Batal
            </button>

            <button
              className="px-4 py-2 bg-[#AA494E] text-white rounded-lg"
              onClick={onApply}
            >
              Terapkan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}