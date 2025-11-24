import React from 'react';
import BreadCrumbs from '../../../../components/common/BreadCrumbs';
import InputField from '../../../../components/common/InputField';
import FormSectionWrapper from '../../../../components/FormSectionWrapper';
import Button from '../../../../components/common/Button';
import { useNavigate } from 'react-router-dom';
import { usePromotionSection } from '../hooks/usePromotionSection';

const PromotionSectionPage = () => {
  const navigate = useNavigate();
  const { loading, formData, setFormData, savePromotion } = usePromotionSection();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit
  const handleSubmit = () => {
    const payload = {
      judul_section: formData.judul_section,
      subjudul_section: formData.subjudul_section,
      label_tombol: formData.label_tombol,
      active_user: formData.active_user,
      app_user: formData.app_user,
      app_rate: formData.app_rate,
    };

    savePromotion(() => navigate(-1), payload);
  };

  return (
    <div className="flex flex-col gap-6 max-w-7xl">
      <BreadCrumbs manual={[{ label: "Promotion Section" }]} />

      <div className="bg-white p-7.5 rounded-[10px]">
        <InputField
          label="Masukkan Judul Promotion Section"
          name="judul_section"
          placeholder="Masukkan judul promotion section"
          value={formData.judul_section}
          onChange={handleChange}
          required
          note="Teks akan tampil sebagai judul utama untuk promosi"
        />
        <InputField
          label="Masukkan Subjudul Promotion Section"
          name="subjudul_section"
          placeholder="Masukkan subjudul promotion section"
          value={formData.subjudul_section}
          onChange={handleChange}
          required
          note="Teks akan tampil sebagai textarea atau deskripsi singkat"
          inputStyle="!mb-0"
        />
      </div>

      <FormSectionWrapper title="Tombol (CTA Buttons)">
        <InputField
          label="Label Tombol 1"
          name="label_tombol"
          placeholder="Masukkan teks dalam tombol"
          value={formData.label_tombol}
          onChange={handleChange}
          note="Contoh: “Download Aplikasi Sekarang”"
          inputStyle="!mb-0"
        />
      </FormSectionWrapper>

      <FormSectionWrapper title="Angka Promosi (Di Bawah Hero)">
        <InputField
          label="Pengguna Aktif"
          name="active_user"
          placeholder="Masukkan teks nominal angka pengguna aktif"
          value={formData.active_user}
          onChange={handleChange}
          note="Akan menampilkan nominal angka"
        />
        <InputField
          label="Pengguna Aplikasi"
          name="app_user"
          placeholder="Masukkan teks nominal angka pengguna aplikasi"
          value={formData.app_user}
          onChange={handleChange}
          note="Akan menampilkan nominal angka"
        />
        <InputField
          label="Rating Aplikasi"
          name="app_rate"
          placeholder="Masukkan teks nominal angka rating aplikasi"
          value={formData.app_rate}
          onChange={handleChange}
          note="Akan menampilkan nominal angka"
          inputStyle="!mb-0"
        />
      </FormSectionWrapper>

      <div className="flex flex-col sm:flex-row justify-end items-start sm:items-center p-5 bg-white rounded-[10px] gap-3">
        <div className="flex gap-3 self-end sm:self-auto">
          <Button
            onClick={() => navigate(-1)}
            className="bg-[#8B8B8B] text-[13px] font-bold rounded-lg hover:bg-gray-500 text-white"
          >
            Kembali
          </Button>
          <Button
            disabled={loading}
            onClick={handleSubmit}
            className="bg-[#AA494E] text-[13px] font-bold rounded-lg hover:bg-[#B21E1E] text-white"
          >
            {loading ? "Menyimpan..." : "Simpan"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PromotionSectionPage;
