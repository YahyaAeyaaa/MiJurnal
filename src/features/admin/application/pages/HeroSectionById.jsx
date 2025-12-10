import { useNavigate, useParams } from "react-router-dom";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import InfoBar from "../../../../components/common/InfoBar";
import FileInput from "../../../../components/common/FileInput";
import InputField from "../../../../components/common/InputField";
import TextareaField from "../../../../components/common/TextareaField";
import Button from "../../../../components/common/Button";
import LoadingSpinner from "../../../../components/LoadingSpinner";
import { useHeroBannerForm } from "../hooks/useHeroBannerForm";

const HeroSectionById = ({ applicationId: propApplicationId }) => {
  const navigate = useNavigate();
  const { id: paramId } = useParams();
  const applicationId = propApplicationId || paramId;

  const {
    application,
    isLoading,
    error,
    banner,
    formData,
    formErrors,
    isSubmitting,
    handleInputChange,
    handleFileChange,
    handleSubmit,
  } = useHeroBannerForm(applicationId);

  const handleBack = () => {
    navigate(`/admin/aplikasi/detail/${applicationId}`);
  };

  if (isLoading && !application) {
    return (
      <div className="min-h-screen">
        <LoadingSpinner text="Memuat data aplikasi..." />
      </div>
    );
  }

  if (error || !application) {
    return (
      <div className="min-h-screen">
        <div className="mb-6">
          <BreadCrumbs />
        </div>
        <div className="bg-white p-5 rounded-xl">
          <div className="text-center py-10">
            <p className="text-red-500 text-lg">
              {error || "Aplikasi tidak ditemukan"}
            </p>
            <Button
              className="bg-[#8B8B8B] text-white rounded-xl mt-4"
              onClick={handleBack}
            >
              Kembali
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen">
        <div className="mb-6">
          <BreadCrumbs
            manual={[
              { label: "Hero Section", path: "/admin/aplikasi/hero-section" },
            ]}
          />
        </div>

        <InfoBar message={`Mengatur banner untuk aplikasi "${application.name}".`} />

        <div className="bg-white p-5 rounded-xl mt-6">
          <p className="text-[15px] font-bold text-[#000405]">Hero Section</p>
          <p className="text-[12px] text-[#000405]/60">
            Akan tampil di bagian paling atas halaman detail aplikasi.
          </p>
          <hr className="border-[#D9D9D9]/80 my-6" />

          <form onSubmit={handleSubmit}>
            <FileInput
              label="Background Image"
              name="image"
              accept="image/*"
              value={formData.image}
              onChange={handleFileChange}
              error={formErrors.image}
            />

            {banner?.image && !formData.image && (
              <div className="mb-4">
                <p className="text-xs text-[#000405]/60 mb-1">Gambar saat ini:</p>
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="w-full max-w-md rounded-lg object-cover border border-gray-200"
                />
              </div>
            )}

            <InputField
              label="Masukkan Headline"
              placeholder="Masukkan Headline Landing Page"
              name="title"
              required
              value={formData.title}
              onChange={handleInputChange}
              error={formErrors.title}
            />

            <InputField
              label="Subtitle (opsional)"
              placeholder="Masukkan subtitle (jika ada)"
              name="subtitle"
              value={formData.subtitle}
              onChange={handleInputChange}
              error={formErrors.subtitle}
            />

            <TextareaField
              label="Description"
              placeholder="Masukkan subheadline sebagai pendukung headline yang Anda buat"
              name="description"
              required
              value={formData.description}
              onChange={handleInputChange}
              error={formErrors.description}
            />

            <InputField
              label="Label Tombol CTA"
              placeholder="Masukkan label untuk tombol CTA"
              name="buttonText"
              required
              value={formData.buttonText}
              onChange={handleInputChange}
              error={formErrors.buttonText}
            />

            <InputField
              label="Link Tombol CTA"
              placeholder="Masukkan link untuk tombol CTA"
              name="buttonLink"
              type="url"
              required
              value={formData.buttonLink}
              onChange={handleInputChange}
              error={formErrors.buttonLink}
            />

            <div className="flex items-center gap-2 my-4">
              <input
                id="published"
                type="checkbox"
                name="published"
                checked={formData.published}
                onChange={handleInputChange}
                className="h-4 w-4 rounded border-gray-300 text-[#AA494E] focus:ring-[#AA494E]"
              />
              <label htmlFor="published" className="text-sm text-[#000405]">
                Tampilkan banner ini di halaman aplikasi
              </label>
            </div>

            <div className="bg-white p-5 rounded-xl mt-6 text-white flex items-center justify-end">
              <Button
                type="button"
                className="bg-[#8B8B8B] rounded-xl mx-3 my-2"
                onClick={handleBack}
                disabled={isSubmitting}
              >
                Kembali
              </Button>
              <Button
                type="submit"
                className="bg-[#AA494E] rounded-xl mx-3 my-2"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Menyimpan..." : "Simpan"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default HeroSectionById;