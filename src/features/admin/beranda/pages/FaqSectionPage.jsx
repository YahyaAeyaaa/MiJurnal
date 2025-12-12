import { useNavigate, useSearchParams } from "react-router-dom";
import FaqTable from "../components/FaqTable";
import AddFaqModal from "../components/AddFaqModal";
import EditFaqModal from "../components/EditFaqModal";
import useFaqs from "../hooks/useFaqs";
import { useFaqSectionForm } from "../hooks/useFaqSectionForm";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import InputField from "../../../../components/common/InputField";
import FormSectionWrapper from "../../../../components/FormSectionWrapper";
import TextareaField from "../../../../components/common/TextareaField";
import Button from "../../../../components/common/Button";
import LoadingSpinner from "../../../../components/LoadingSpinner";
import DeleteConfirmModal from "../../../../components/DeleteConfirmModal";

export default function FaqSectionPage({ applicationId: propApplicationId }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const applicationId = propApplicationId || searchParams.get("application_id");

  const {
    faqs,
    recordMap,
    sectionData,
    isLoading,
    isModalOpen,
    setIsModalOpen,
    isEditModalOpen,
    setIsEditModalOpen,
    selectedFaq,
    handleAddFaq,
    handleConfirmAdd,
    handleEdit,
    handleConfirmEdit,
    handleDelete,
    refetchFaqs,
    editErrors,
    addErrors,
    clearAddError,
    clearEditError
  } = useFaqs(applicationId);

  const { formData, setFormData, errors, loading, submit } = useFaqSectionForm(
    sectionData,
    faqs,
    recordMap,
    applicationId
  );

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const handleSaveAll = async () => {
    const success = await submit(faqs, recordMap);
    if (success) {
      await refetchFaqs();
      navigate(-1); 
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-7xl">
      <BreadCrumbs manual={[{ label: "FAQ Section" }]} />

      <FormSectionWrapper
        title="Judul FAQ Section"
        description="Judul akan tampil sebagai heading utama section FAQ"
      >
        <InputField
          label="Masukkan Judul FAQ Section"
          name="title"
          placeholder="Masukkan judul FAQ section"
          value={formData.title}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, title: e.target.value }))
          }
          error={errors.title}
          required
        />
      </FormSectionWrapper>

      <FormSectionWrapper
        title="List FAQ"
        description="Maksimal 5 FAQ"
        showButton
        onButtonClick={handleAddFaq}
        buttonText="Tambah FAQ"
      >
        <FaqTable data={faqs} onEdit={handleEdit} onDelete={handleDelete} />
      </FormSectionWrapper>

      <FormSectionWrapper
        title="Call-to-Action (CTA) Box"
        description="Tambahkan point yang menjadi highlight untuk aplikasi-aplikasi pada MiJurnal"
      >
        <InputField
          label="Masukkan Judul box FAQ"
          name="cta_title"
          placeholder="Misalnya: Apakah Anda memiliki pertanyaan lebih lanjut?"
          value={formData.cta_title}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, cta_title: e.target.value }))
          }
          note="Headline akan tampil di bagian atas box FAQ"
          error={errors.cta_title}
        />

        <TextareaField
          label="Masukkan Deskripsi"
          name="cta_description"
          placeholder="Masukkan subheadline sebagai pendukung headline yang Anda buat"
          value={formData.cta_description}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, cta_description: e.target.value }))
          }
          inputStyle="!mb-0"
          note="Subheadline akan tampil di bagian bawah headline"
          error={errors.cta_description}
        />
      </FormSectionWrapper>

      <div className="flex justify-between items-center bg-white p-5 rounded-lg">
        <p className="text-[13px] text-[#8B8B8B]">
          FAQ ditambahkan: {faqs.length} / 5
        </p>

        <div className="flex gap-3">
          <Button
            onClick={() => navigate(-1)}
            className="bg-gray-500 rounded-[8px] text-white"
          >
            Kembali
          </Button>

          <Button
            onClick={handleSaveAll}
            disabled={loading || faqs.length === 0}
            className="bg-[#AA494E] text-white rounded-[8px] disabled:opacity-50"
          >
            {loading ? "Menyimpan..." : "Simpan"}
          </Button>
        </div>
      </div>

      <AddFaqModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleConfirmAdd}
        errors={addErrors}
        onClearError={clearAddError}
      />

      <EditFaqModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        faq={selectedFaq}
        onUpdate={handleConfirmEdit}
        errors={editErrors}
        onClearError={clearEditError}
      />

      <DeleteConfirmModal />
    </div>
  );
}