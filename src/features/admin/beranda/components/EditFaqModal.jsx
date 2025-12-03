import { useState, useEffect } from "react";
import ModalWrapper from "../../../../components/ModalWrapper";
import TextareaField from "../../../../components/common/TextareaField";
import InputField from "../../../../components/common/InputField";
import { Toasts } from "../../../../utils/Toast";

export default function EditFaqModal({
  isOpen,
  onClose,
  faq,
  sectionData,
  onUpdate,
  isSubmitting = false,
}) {
  const [formData, setFormData] = useState({
    title: "",
    question: "",
    answer: "",
    cta_title: "",
    cta_description: "",
  });

  useEffect(() => {
    if (faq || sectionData) {
      setFormData({
        title: faq?.title || sectionData?.title || "",
        question: faq?.question || "",
        answer: faq?.answer || "",
        cta_title: faq?.cta_title || sectionData?.cta_title || "",
        cta_description: faq?.cta_description || sectionData?.cta_description || "",
      });
    }
  }, [faq, sectionData]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleUpdate = async () => {
    if (isSubmitting) return;
    const { title, question, answer, cta_title, cta_description } = formData;

    if (!question.trim() || !answer.trim()) {
      Toasts("error", 3000, "Gagal", "Pertanyaan dan jawaban wajib diisi.");
      return;
    }

    const isSuccess = await onUpdate?.({
      ...faq,
      title,
      question,
      answer,
      cta_title,
      cta_description,
    });
    if (isSuccess) {
      onClose();
    }
  };

  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={onClose}
      icon="wpf:faq"
      iconBg="#E45E14"
      title="Edit FAQ"
      description="Edit FAQ Anda"
      confirmText={isSubmitting ? "Menyimpan..." : "Simpan"}
      confirmColor="bg-[#E45E14]"
      onConfirm={handleUpdate}
    >
      <div className="space-y-4">
        <InputField
          name="title"
          label="Judul FAQ Section"
          value={formData.title}
          onChange={handleChange}
          placeholder="Masukkan judul FAQ section"
        />
        <InputField
          name="question"
          label="Pertanyaan"
          value={formData.question}
          onChange={handleChange}
          placeholder="Masukkan pertanyaan..."
          required
        />
        <TextareaField
          name="answer"
          label="Jawaban"
          value={formData.answer}
          onChange={handleChange}
          placeholder="Masukkan jawaban..."
          required
        />
        <InputField
          name="cta_title"
          label="Judul Box FAQ (CTA)"
          value={formData.cta_title}
          onChange={handleChange}
          placeholder="Misalnya: Apakah Anda memiliki pertanyaan lebih lanjut?"
        />
        <TextareaField
          name="cta_description"
          label="Deskripsi CTA"
          value={formData.cta_description}
          onChange={handleChange}
          placeholder="Masukkan subheadline sebagai pendukung headline yang Anda buat"
        />
      </div>
    </ModalWrapper>
  );
}
