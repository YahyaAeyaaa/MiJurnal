import React, { useState } from 'react';
import BreadCrumbs from '../../../../components/common/BreadCrumbs';
import InputField from '../../../../components/common/InputField';
import FormSectionWrapper from '../../../../components/FormSectionWrapper';
import Button from '../../../../components/common/Button';
import { useNavigate } from 'react-router-dom';
import { usePromotionSection } from '../hooks/usePromotionSection';
import { Toasts } from "../../../../utils/Toast";

const PromotionSectionPage = () => {
  const navigate = useNavigate();
  const { loading, formData, setFormData, savePromotion } = usePromotionSection();

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    const numericFields = ["active_user", "app_user", "app_rate"];
    if (numericFields.includes(name)) {
      if (!/^[0-9]*$/.test(value)) return; // Tolak input selain angka
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateInputs = () => {
    let newErrors = {};

    // field wajib
    if (!formData.judul_section.trim()) newErrors.judul_section = "Judul wajib diisi!";
    if (!formData.subjudul_section.trim()) newErrors.subjudul_section = "Subjudul wajib diisi!";
    if (!formData.label_tombol.trim()) newErrors.label_tombol = "Label tombol wajib diisi!";

    // validasi angka
    const numericFields = [
      { key: "active_user", label: "Pengguna aktif" },
      { key: "app_user", label: "Pengguna aplikasi" },
      { key: "app_rate", label: "Rating aplikasi" },
    ];

    numericFields.forEach((field) => {
      const value = formData[field.key];

      if (!value.trim()) {
        newErrors[field.key] = `${field.label} wajib diisi!`;
      } else if (!/^[0-9]+$/.test(value)) {
        newErrors[field.key] = `${field.label} harus berupa angka!`;
      }
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit
  const handleSubmit = () => {
    if (!validateInputs()) {
      Toasts("warning", 3000, "Masih ada field yang tidak valid!");
      return;
    }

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
          error={errors.judul_section}
        />

        <InputField
          label="Masukkan Subjudul Promotion Section"
          name="subjudul_section"
          placeholder="Masukkan subjudul promotion section"
          value={formData.subjudul_section}
          onChange={handleChange}
          required
          error={errors.subjudul_section}
        />
      </div>

      <FormSectionWrapper title="Tombol (CTA Buttons)">
        <InputField
          label="Label Tombol 1"
          name="label_tombol"
          placeholder="Masukkan teks dalam tombol"
          value={formData.label_tombol}
          onChange={handleChange}
          error={errors.label_tombol}
        />
      </FormSectionWrapper>

      <FormSectionWrapper title="Angka Promosi (Di Bawah Hero)">
        <InputField
          label="Pengguna Aktif"
          name="active_user"
          placeholder="Masukkan nominal pengguna aktif"
          value={formData.active_user}
          onChange={handleChange}
          error={errors.active_user}
        />

        <InputField
          label="Pengguna Aplikasi"
          name="app_user"
          placeholder="Masukkan nominal pengguna aplikasi"
          value={formData.app_user}
          onChange={handleChange}
          error={errors.app_user}
        />

        <InputField
          label="Rating Aplikasi"
          name="app_rate"
          placeholder="Masukkan rating aplikasi"
          value={formData.app_rate}
          onChange={handleChange}
          error={errors.app_rate}
        />
      </FormSectionWrapper>

      <div className="flex justify-end p-5 bg-white rounded-[10px] gap-3">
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
  );
};

export default PromotionSectionPage;
