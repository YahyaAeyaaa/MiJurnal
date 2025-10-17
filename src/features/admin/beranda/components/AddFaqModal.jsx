import { useState } from "react";
import InputField from "../../../../components/common/InputField";
import ModalWrapper from "../../../../components/ModalWrapper";
import TextareaField from "../../../../components/common/TextareaField";

export default function AddFaqModal({ isOpen, onClose, onSave }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleSave = () => {
    if (!question.trim() || !answer.trim()) return;
    onSave({ question, answer });
    setQuestion("");
    setAnswer("");
    onClose();
  };

  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={onClose}
      icon='wpf:faq'
      iconBg="#AA494E"
      title="Tambah FAQ"
      description="Tambahkan (maksimal 5) FAQ yang sering ditanyakan oleh orang-orang"
      confirmText="Tambah"
      confirmColor="bg-[#AA494E]"
      onConfirm={handleSave}
    >
      <div className="space-y-4">
        <InputField
          label="Pertanyaan"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Masukkan pertanyaan..."
          required
        />
        <TextareaField
          label="Jawaban"
          type="textarea"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Masukkan jawaban..."
          required
        />
      </div>
    </ModalWrapper>
  );
}
