import { useState, useEffect } from "react";
import FaqTable from "../components/FaqTable";
import AddFaqModal from "../components/AddFaqModal";
import EditFaqModal from "../components/EditFaqModal";
import useFaqs from "../hooks/useFaqs";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import InputField from "../../../../components/common/InputField";
import { IoAddCircleOutline } from "react-icons/io5";
import FormSectionWrapper from "../../../../components/FormSectionWrapper";
import TextareaField from "../../../../components/common/TextareaField";
import { useNavigate } from "react-router-dom";
import Button from "../../../../components/common/Button";
import DeleteConfirmModal from "../../../../components/DeleteConfirmModal";
import { Toasts } from "../../../../utils/Toast";

export default function FaqSectionPage() {
  const navigate = useNavigate();
  const {
    faqData,
    sectionData,
    isLoadingFaq,
    faqError,
    isSavingCta,
    isSubmittingFaq,
    isDeletingFaq,
    isUpdatingFaq,
    addFaq,
    updateFaqById,
    deleteFaqById,
    saveAllData,
  } = useFaqs();
  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedFaq, setSelectedFaq] = useState(null);
  const [formData, setFormData] = useState({
    judul_section: "",
    judul_box: "",
    deskripsi: "",
  });
  const [isFormInitialized, setIsFormInitialized] = useState(false);

  // Load section data dari hook ke form saat data tersedia (hanya sekali saat initial load)
  useEffect(() => {
    if (sectionData && !isFormInitialized) {
      // Hanya update form jika form masih kosong (initial load)
      const hasData = sectionData.title || sectionData.cta_title || sectionData.cta_description;
      if (hasData) {
        setFormData({
          judul_section: sectionData.title || "",
          judul_box: sectionData.cta_title || "",
          deskripsi: sectionData.cta_description || "",
        });
        setIsFormInitialized(true);
      }
    }
  }, [sectionData, isFormInitialized]);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [faqToDelete, setFaqToDelete] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Tambah FAQ ke table saja (tidak langsung ke API) klik simpan baru ke api
  const handleAddFaq = (newFaq) => {
    const success = addFaq(newFaq);
    
    if (success) {
      setOpenAdd(false); // Tutup modal setelah berhasil
    }
  };

  const handleEditFaq = (faq) => {
    setSelectedFaq(faq);
    setOpenEdit(true);
  };

  const handleDeleteClick = (faq) => {
    setFaqToDelete(faq);
    setIsDeleteModalOpen(true);
  };

  // Hapus FAQ via API
  const confirmDeleteFaq = async () => {
    if (!faqToDelete) {
      console.warn("Tidak ada FAQ yang dipilih untuk dihapus");
      return;
    }
    if (!faqToDelete.id) {
      console.error("FAQ tidak memiliki ID:", faqToDelete);
      Toasts("error", 3000, "Gagal", "FAQ tidak memiliki ID yang valid.");
      setIsDeleteModalOpen(false);
      setFaqToDelete(null);
      return;
    }
    
    console.log("Menghapus FAQ:", faqToDelete);
    const success = await deleteFaqById(faqToDelete.id);
    
    if (success) {
      setIsDeleteModalOpen(false);
      setFaqToDelete(null);
    }
  };

  // Update FAQ langsung ke API (hanya question dan answer)
  const handleUpdateFaq = async (updatedFaq) => {
    if (!updatedFaq?.id) return false;
    const success = await updateFaqById(updatedFaq.id, {
      question: updatedFaq.question,
      answer: updatedFaq.answer,
    });
    return success;
  };

  // Save semua data (FAQ + CTA) ke API
  const handleSaveAll = async () => {
    const success = await saveAllData({
      title: formData.judul_section,
      cta_title: formData.judul_box,
      cta_description: formData.deskripsi,
    });
    
    // Setelah save berhasil, update form dengan nilai yang baru saja di-save
    // Ini mencegah form di-reset ke nilai lama dari server
    if (success) {
      // Form sudah memiliki nilai yang benar, tidak perlu di-update
      // Tapi pastikan flag initialized tetap true
      setIsFormInitialized(true);
    }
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
        {isLoadingFaq && (
          <p className="mt-4 text-sm text-gray-500 italic">Memuat data FAQ...</p>
        )}
        {faqError && !isLoadingFaq && (
          <p className="mt-4 text-sm text-red-500">{faqError}</p>
        )}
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
          <Button
            onClick={handleSaveAll}
            loading={isSavingCta || isSubmittingFaq}
            loadingText="Menyimpan..."
            disabled={isSavingCta || isSubmittingFaq}
            className="bg-[#AA494E] text-[13px] font-bold rounded-lg hover:bg-[#B21E1E] text-white"
          >
            Simpan
          </Button>
        </div>
      </div>

      <AddFaqModal
        isOpen={openAdd}
        onClose={() => setOpenAdd(false)}
        onSave={handleAddFaq}
        isLoading={isSubmittingFaq}
      />

      <EditFaqModal
        isOpen={openEdit}
        onClose={() => setOpenEdit(false)}
        faq={selectedFaq}
        onUpdate={handleUpdateFaq}
        isSubmitting={isUpdatingFaq}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDeleteFaq}
        isLoading={isDeletingFaq}
      />
    </div>
  );
}
