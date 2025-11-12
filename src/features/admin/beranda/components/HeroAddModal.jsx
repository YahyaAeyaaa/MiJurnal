import { useState } from "react";
import InputField from "../../../../components/common/InputField";
import ModalWrapper from "../../../../components/ModalWrapper";
import TextareaField from "../../../../components/common/TextareaField";
import FileInput from "../../../../components/common/FileInput";

export default function HeroAddModal({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    image: null,
    headline: "",
    subheadline: "",
    cta_button: ""
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSave = () => {
    const { headline, subheadline, cta_button } = formData;
    if (!headline.trim() || !subheadline.trim() || !cta_button.trim()) return;
    onSave(formData);
    setFormData({ headline: "", subheadline: "", cta_button: "" });
    onClose();
  };

  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={onClose}
      icon="material-symbols:star-shine-rounded"
      iconBg="#AA494E"
      title="Tambah Slide Hero Section"
      description="Tambahkan (maksimal 5) slide yang akan ditampilkan di halaman awal landing"
      confirmText="Tambah"
      confirmColor="bg-[#AA494E]"
      onConfirm={handleSave}
    >
      <div className="space-y-4">
        <FileInput
            label="Masukkan Gambar"
            name="image"
            required
            accept="image/*"
            onChange={handleChange}
            note='Gambar akan tampil di bagian paling atas landing page dalam slider'
          />
        <InputField
          name="headline"
          label="Masukkan Headline"
          value={formData.headline}
          onChange={handleChange}
          placeholder="Masukkan headline utama landing page"
          required
        />
        <TextareaField
          name="subheadline"
          label="Masukkan Subheadline"
          value={formData.subheadline}
          onChange={handleChange}
          placeholder="Masukkan subheadline sebagai pendukung headline yang Anda buat"
          required
        />
        <InputField
          name="cta_button"
          label="Tombol CTA"
          value={formData.cta_button}
          onChange={handleChange}
          placeholder="Tombol ajakan"
          required
          styleInput="!mb-0"
        />
      </div>
    </ModalWrapper>
  );
}
