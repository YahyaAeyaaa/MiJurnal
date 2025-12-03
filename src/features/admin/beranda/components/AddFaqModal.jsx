import { useState, useEffect } from "react";
import InputField from "../../../../components/common/InputField";
import ModalWrapper from "../../../../components/ModalWrapper";
import TextareaField from "../../../../components/common/TextareaField";
import { Toasts } from "../../../../utils/Toast";

export default function AddFaqModal({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    question: "",
    answer: "",
  });

  // Reset form saat modal dibuka
  useEffect(() => {
    if (isOpen) {
      setFormData({ question: "", answer: "" });
    }
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSave = () => {
    const { question, answer } = formData;

    if (!question.trim() || !answer.trim()) {
      Toasts("error", 3000, "Gagal", "Pertanyaan dan jawaban wajib diisi.");
      return;
    }

    onSave(formData);
    setFormData({ question: "", answer: "" });
    onClose();
  };

  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={onClose}
      icon="wpf:faq"
      iconBg="#AA494E"
      title="Tambah FAQ"
      description="Tambahkan (maksimal 5) FAQ yang sering ditanyakan oleh orang-orang"
      confirmText="Tambah"
      confirmColor="bg-[#AA494E]"
      onConfirm={handleSave}
    >
      <div className="space-y-4">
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
      </div>
    </ModalWrapper>
  );
}
