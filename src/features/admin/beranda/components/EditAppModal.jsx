import { useState, useEffect } from "react";
import ModalWrapper from "../../../../components/ModalWrapper";
import SelectField from "../../../../components/common/SelectField";

export default function EditAppModal({
  isOpen,
  onClose,
  onConfirm,
  defaultValue = "",
  options = [],
}) {
  const [selected, setSelected] = useState("");

  useEffect(() => {
    setSelected(defaultValue);
  }, [defaultValue, isOpen]);

  return (
    <ModalWrapper
      isOpen={isOpen}
      onClose={onClose}
      icon="ri:apps-2-ai-fill"
      iconBg="#E45E14"
      title="Ganti Aplikasi"
      description="Ganti aplikasi yang ingin Anda tampilkan."
      confirmText="Simpan"
      confirmColor="bg-primary-orange"
      cancelColor="bg-[#8B8B8B]"
      onConfirm={() => {
        if (selected) onConfirm(selected);
      }}
    >
      <SelectField
        label="Pilih Aplikasi"
        required
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        placeholder="Pilih aplikasi yang ingin ditampilkan"
        options={options}
      />
    </ModalWrapper>
  );
}
