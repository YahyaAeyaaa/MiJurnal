import { useState, useEffect } from "react";
import { FaPen } from "react-icons/fa6";
import ModalWrapper from "../../../../components/ModalWrapper";
import TextareaField from "../../../../components/common/TextareaField";
import InputField from "../../../../components/common/InputField";

export default function EditFaqModal({ isOpen, onClose, faq, onUpdate }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  useEffect(() => {
    if (faq) {
      setQuestion(faq.question);
      setAnswer(faq.answer);
    }
  }, [faq]);

  const handleUpdate = () => {
    if (!question.trim() || !answer.trim()) return;
    onUpdate({ ...faq, question, answer });
    onClose();
  };

  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={onClose}
      icon='wpf:faq'
      iconBg="#E45E14"
      title="Edit FAQ"
      description="Edit FAQ Anda"
      confirmText="Simpan"
      confirmColor="bg-[#E45E14]"
      onConfirm={handleUpdate}
    >
      <div className="space-y-4">
        <InputField
          label="Pertanyaan"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <TextareaField
          label="Jawaban"
          type="textarea"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />
      </div>
    </ModalWrapper>
  );
}
