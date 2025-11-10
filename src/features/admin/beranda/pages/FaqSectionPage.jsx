import { useState } from "react";
import FaqTable from "../components/FaqTable";
import AddFaqModal from "../components/AddFaqModal";
import EditFaqModal from "../components/EditFaqModal";
import faqDataJson from "../data/faqData.json";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import InputField from "../../../../components/common/InputField";
import { IoAddCircleOutline } from "react-icons/io5";
import FormSectionWrapper from "../../../../components/FormSectionWrapper";
import TextareaField from "../../../../components/common/TextareaField";
import { useNavigate } from "react-router-dom";
import Button from "../../../../components/common/Button";
import DeleteConfirmModal from "../../../../components/DeleteConfirmModal";

export default function FaqSectionPage() {
  const navigate = useNavigate();
  const [faqData, setFaqData] = useState(faqDataJson);
  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedFaq, setSelectedFaq] = useState(null);
  const [formData, setFormData] = useState({
    judul_section: "",
    judul_box: "",
    deskripsi: "",
  });

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [faqToDelete, setFaqToDelete] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddFaq = (newFaq) => {
    const newItem = { id: Date.now(), ...newFaq };
    setFaqData((prev) => [...prev, newItem]);
  };

  const handleEditFaq = (faq) => {
    setSelectedFaq(faq);
    setOpenEdit(true);
  };

  const handleDeleteClick = (faq) => {
    setFaqToDelete(faq);
    setIsDeleteModalOpen(true);
  };

  const confirmDeleteFaq = () => {
    setFaqData((prev) => prev.filter((item) => item.id !== faqToDelete.id));
    setIsDeleteModalOpen(false);
    setFaqToDelete(null);
  };

  const handleUpdateFaq = (updatedFaq) => {
    setFaqData((prev) =>
      prev.map((item) => (item.id === updatedFaq.id ? updatedFaq : item))
    );
  };

  return (
    <div className="flex flex-col gap-6 max-w-7xl">
      <BreadCrumbs manual={[{ label: "FAQ Section" }]} />

      <div className="bg-white p-7.5 rounded-[10px]">
        <InputField
          label="Masukkan Judul FAQ Section"
          name="judul_section"
          placeholder="Masukkan judul FAQ section"
          value={formData.judul_section}
          onChange={handleChange}
          required
        />

        <div className="flex items-center justify-end mt-8 mb-4">
          <button
            onClick={() => setOpenAdd(true)}
            type="button"
            className="flex items-center gap-1 inter text-xs md:text-[15px] font-medium group"
          >
            <IoAddCircleOutline className="h-3 w-3 md:w-5 md:h-5 text-primary-red" />
            <span className="relative bg-gradient-to-b from-primary-orange to-primary-red bg-clip-text text-transparent after:content-[''] after:absolute after:left-0 after:-bottom-[2px] after:w-0 after:h-[1px] after:bg-gradient-to-r after:from-[#E45E14] after:to-[#CA2323] group-hover:after:w-full after:transition-all after:duration-300">
              Tambah FAQ Baru (Maks 5)
            </span>
          </button>
        </div>

        <FaqTable
          data={faqData}
          onEdit={handleEditFaq}
          onDelete={handleDeleteClick} 
        />
      </div>

      <FormSectionWrapper
        title="Call-to-Action (CTA) Box"
        description="Tambahkan point yang menjadi highlight untuk aplikasi-aplikasi pada MiJurnal"
      >
        <InputField
          label="Masukkan Judul box FAQ"
          name="judul_box"
          placeholder="Misalnya: Apakah Anda memiliki pertanyaan lebih lanjut?"
          value={formData.judul_box}
          onChange={handleChange}
          required
          note="Headline akan tampil di bagian atas box FAQ"
        />

        <TextareaField
          label="Masukkan Deskripsi"
          name="deskripsi"
          placeholder="Masukkan subheadline sebagai pendukung headline yang Anda buat"
          value={formData.deskripsi}
          onChange={handleChange}
          inputStyle="!mb-0"
          required
          note="Subheadline akan tampil di bagian bawah headline dalam slider"
        />
      </FormSectionWrapper>

      <div className="flex flex-col sm:flex-row justify-end items-start sm:items-center p-5 bg-white rounded-[10px] gap-3">
        <div className="flex gap-3 self-end sm:self-auto">
          <Button
            onClick={() => navigate(-1)}
            className="bg-[#8B8B8B] text-[13px] font-bold rounded-lg hover:bg-gray-500 text-white"
          >
            Kembali
          </Button>
          <Button className="bg-[#AA494E] text-[13px] font-bold rounded-lg hover:bg-[#B21E1E] text-white">
            Simpan
          </Button>
        </div>
      </div>

      <AddFaqModal
        isOpen={openAdd}
        onClose={() => setOpenAdd(false)}
        onSave={handleAddFaq}
      />

      <EditFaqModal
        isOpen={openEdit}
        onClose={() => setOpenEdit(false)}
        faq={selectedFaq}
        onUpdate={handleUpdateFaq}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDeleteFaq}
      />
    </div>
  );
}
