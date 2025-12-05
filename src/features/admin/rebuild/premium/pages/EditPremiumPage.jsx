import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BreadCrumbs from "../../../../../components/common/BreadCrumbs";
import RichTextEditor from "../../../../../components/common/RichTextEditor";

export default function EditPremiumPage({ initialData }) {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    nama: "",
    harga: "",
    masa: "1 Bulan",
    keterangan: "",
    benefit: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        nama: initialData.nama || "",
        harga: initialData.harga || "",
        masa: initialData.masa || "1 Bulan",
        keterangan: initialData.keterangan || "",
        benefit: initialData.benefit || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validasi sederhana
    if (!form.nama || !form.harga || !form.masa || !form.keterangan || !form.benefit) {
      alert("Semua field wajib diisi!");
      return;
    }

    console.log("Data Paket Diubah:", form);
    navigate("/admin/premium");
  };

  return (
    <div className="max-w-7xl mx-auto flex flex-col gap-6">
      <BreadCrumbs />

      {/* Card Form */}
      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-xl font-bold mb-2">Edit Paket</h2>
        <p className="text-gray-600 mb-4">
          Edit paket premium yang ingin Anda tampilkan di halaman paket premium.
        </p>
        <div className="w-full h-[1px] bg-gray-200 mb-6"></div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Nama Paket */}
          <div className="flex flex-col gap-1">
            <label className="font-medium">
              Nama Paket <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="nama"
              value={form.nama}
              onChange={handleChange}
              placeholder="Masukkan nama paket"
              className="border border-gray-300 rounded-lg px-3 py-2 text-base focus:outline-none focus:border-red-500"
              required
            />
          </div>

          {/* Harga & Masa Berlaku */}
          <div className="flex gap-4">
            <div className="flex-1 flex flex-col gap-1">
              <label className="font-medium">
                Harga Paket <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="harga"
                value={form.harga}
                onChange={handleChange}
                placeholder="Masukkan harga paket"
                className="border border-gray-300 rounded-lg px-3 py-2 text-base focus:outline-none focus:border-red-500"
                required
              />
            </div>

            <div className="flex-1 flex flex-col gap-1">
              <label className="font-medium">
                Masa Berlaku <span className="text-red-500">*</span>
              </label>
              <select
                name="masa"
                value={form.masa}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-3 py-2 text-base focus:outline-none focus:border-red-500"
                required
              >
                <option value="1 Bulan">1 Bulan</option>
                <option value="3 Bulan">3 Bulan</option>
                <option value="6 Bulan">6 Bulan</option>
                <option value="1 Tahun">1 Tahun</option>
              </select>
            </div>
          </div>

          {/* Keterangan */}
          <RichTextEditor
            label={
              <>
                Keterangan <span className="text-red-500">*</span>
              </>
            }
            name="keterangan"
            value={form.keterangan}
            onChange={(e) =>
                setForm((prev) => ({
                ...prev,
                [e.target.name]: e.target.value,
                }))
            }
          />

          {/* Benefit */}
          <RichTextEditor
            label={
              <>
                Benefit <span className="text-red-500">*</span>
              </>
            }
            name="benefit"
            value={form.benefit}
            onChange={(e) =>
                setForm((prev) => ({
                ...prev,
                [e.target.name]: e.target.value,
                }))
            }
          />
        </form>
      </div>

      {/* Card Tombol */}
      <div className="bg-white shadow-md rounded-xl p-4 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => navigate("/admin/premium")}
          className="px-6 py-2 bg-[#8B8B8B] text-white rounded-lg hover:bg-gray-300 transition"
        >
          Kembali
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          className="px-6 py-2 bg-[#E45E14] text-white rounded-lg hover:opacity-90 transition"
        >
          Simpan
        </button>
      </div>
    </div>
  );
}