import React, { useState } from 'react'
import BreadCrumbs from '../../../../components/common/BreadCrumbs'
import FormSectionWrapper from '../../../../components/FormSectionWrapper'
import InputField from '../../../../components/common/InputField'
import FileInput from '../../../../components/common/FileInput'
import TextareaField from '../../../../components/common/TextareaField'
import Button from '../../../../components/common/Button'
import { useNavigate } from 'react-router-dom'

const NewsPage = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    headline: "",
    description: "",
    cta_button: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="flex flex-col gap-6 max-w-7xl">
      <BreadCrumbs />

      <form onSubmit={handleSubmit}>
        <FormSectionWrapper
          title="Hero Section"
          description="Akan tampil di bagian paling atas halaman ruang berita."
        >
          <FileInput
            label="Masukkan Gambar"
            name="image"
            required
            accept="image/*"
            value={formData.image}
            onChange={handleChange}
          />

          <InputField
            label="Masukkan Headline*"
            name="headline"
            placeholder="Masukkan headline ruang berita"
            value={formData.headline}
            onChange={handleChange}
            required
          />

          <TextareaField
            label="Masukkan Deskripsi"
            name="description"
            placeholder="Masukkan subheadline sebagai pendukung headline yang Anda buat"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <InputField
            label="Label Tombol CTA"
            name="cta_button"
            placeholder="Masukkan label untuk tombol CTA"
            value={formData.cta_button}
            onChange={handleChange}
            required
            note="Tombol ini berfungsi untuk scroll ke bawah (feature section)"
          />
        </FormSectionWrapper>

        <div className="flex flex-col sm:flex-row justify-end items-start sm:items-center p-5 bg-white rounded-[10px] gap-3">
          <div className="flex gap-3 self-end sm:self-auto">
            <Button
              type="button"
              onClick={() => navigate(-1)}
              className="bg-[#8B8B8B] text-[13px] font-bold rounded-lg hover:bg-gray-500 text-white"
            >
              Kembali
            </Button>
            <Button
              type="submit"
              className="bg-[#AA494E] text-[13px] font-bold rounded-lg hover:bg-[#B21E1E] text-white"
            >
              Simpan
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default NewsPage
