import { useState, useEffect } from "react";
import ModalWrapper from "../../../../components/ModalWrapper";
import TextareaField from "../../../../components/common/TextareaField";
import InputField from "../../../../components/common/InputField";

export default function EditFaqModal({
  isOpen,
  onClose,
  faq,
  onUpdate,
  isSubmitting = false,
}) {
  const [formData, setFormData] = useState({
    question: "",
    answer: "",
  });

  useEffect(() => {
    if (faq) {
      setFormData({
        question: faq.question || "",
        answer: faq.answer || "",
      });
    }
  }, [faq]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleUpdate = async () => {
    if (isSubmitting) return;
    const { question, answer } = formData;
    if (!question.trim() || !answer.trim()) return;
    const isSuccess = await onUpdate?.({ ...faq, ...formData });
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
          name="question"
          label="Pertanyaan"
          value={formData.question}
          onChange={handleChange}
        />
        <TextareaField
          name="answer"
          label="Jawaban"
          value={formData.answer}
          onChange={handleChange}
        />
      </div>
    </ModalWrapper>
  );
}
