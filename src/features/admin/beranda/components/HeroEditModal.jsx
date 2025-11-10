import { useState, useEffect } from "react";
import ModalWrapper from "../../../../components/ModalWrapper";
import TextareaField from "../../../../components/common/TextareaField";
import InputField from "../../../../components/common/InputField";
import FileInput from "../../../../components/common/FileInput";

export default function HeroEditModal({ isOpen, onClose, hero, onUpdate }) {
  const [formData, setFormData] = useState({
    image: null,
    headline: "",
    subheadline: "",
    cta_button: ""
  });

  useEffect(() => {
    if (hero) {
      setFormData({
        image: hero.image || "",
        headline: hero.headline || "",
        subheadline: hero.subheadline || "",
        cta_button: hero.cta_button || ""
      });
    }
  }, [hero]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleUpdate = () => {
    const { headline, subheadline, cta_button } = formData;
    if (!headline.trim() || !subheadline.trim() || !cta_button.trim()) return;
    onUpdate({ ...hero, ...formData });
    onClose();
  };

  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={onClose}
      icon="material-symbols:star-shine-rounded"
      iconBg="#E45E14"
      title="Edit (maksimal 5) slide yang akan ditampilkan di halaman awal landing"
      description="Edit FAQ Anda"
      confirmText="Simpan"
      confirmColor="bg-[#E45E14]"
      onConfirm={handleUpdate}
    >
      <div className="space-y-4">
        <FileInput
            label="Edit Gambar"
            name="image"
            required
            accept="image/*"
            onChange={handleChange}
            note='Gambar akan tampil di bagian paling atas landing page dalam slider'
          />
        <InputField
          name="headline"
          label="Edit Headline"
          value={formData.headline}
          onChange={handleChange}
          placeholder="Masukkan headline utama landing page"
          required
        />
        <TextareaField
          name="subheadline"
          label="Edit Subheadline"
          value={formData.subheadline}
          onChange={handleChange}
          placeholder="Masukkan subheadline sebagai pendukung headline yang Anda buat"
          required
        />
        <InputField
          name="cta_button"
          label="Edit Tombol CTA"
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
