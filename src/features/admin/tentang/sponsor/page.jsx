import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import TextArea from "../../../../components/common/TextArea";
import FileInput from "../../../../components/common/FileInput";
import ActionButtons from "../components/ActionButtons";
import { CARD_STYLES } from "../constants/tentangConstants";
import { IoAddCircleOutline, IoRemoveCircleOutline } from "react-icons/io5";
import useSponsorSection from "../../beranda/hooks/useSponsorSection";

const SponsorPage = () => {
  const navigate = useNavigate();

  const {
    loading,
    form,
    addImage,
    removeImage,
    handleChange,
    handleFile,
    handleSubmit,
    fetchSponsor,          // <---- pastikan ada
  } = useSponsorSection();

  // 🔥 WAJIB: Ambil data sponsor saat halaman dibuka
  useEffect(() => {
    fetchSponsor();
  }, [fetchSponsor]);

  const submitAndBack = async () => {
    const ok = await handleSubmit();
    if (ok !== false) navigate(-1);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <BreadCrumbs
          manual={[
            { label: "Pengaturan Landing Page", path: "/admin/beranda" },
            { label: "Daftar Aplikasi", path: "/admin/aplikasi" },
            { label: "Section Sponsor", path: "/admin/sponsor" },
          ]}
        />
      </div>

      {/* Card */}
      <div className={`${CARD_STYLES.MAIN} p-6`}>
        <div className="mb-6">
          <h2 className="text-[15px] font-bold">Section Sponsor</h2>
          <p className="text-xs text-gray-500">
            Akan tampil di bagian tengah di bawah section tim tentang kami.
          </p>
          <hr className="border-[#D9D9D9]/80 my-6" />
        </div>

        {/* FORM */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitAndBack();
          }}
        >
          {/* DESCRIPTION */}
          <div className="mb-6">
            <TextArea
              label="Deskripsi Singkat Halaman Sponsor"
              name="description"
              value={form.description}
              placeholder="Masukkan deskripsi singkat sebagai pembuka sponsor"
              required={true}
              rows={4}
              onChange={(e) => handleChange("description", e.target.value)}
            />
          </div>

          {/* IMAGE UPLOAD */}
          <div className="mb-6 space-y-4">
            {form.images.map((item, index) => (
              <div key={index} className="relative">
                <FileInput
                  label={`Gambar Sponsor ${index + 1}`}
                  value={item.file}
                  preview={item.preview}
                  onChange={(e) => handleFile(index, e)}
                />

                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-7.5 right-12"
                  >
                    <IoRemoveCircleOutline className="h-3 w-3 md:w-5 md:h-5 text-primary-red" />
                  </button>
                )}

                {index === form.images.length - 1 && (
                  <button
                    type="button"
                    onClick={addImage}
                    className="absolute top-7.5 right-4"
                  >
                    <IoAddCircleOutline className="h-3 w-3 md:w-5 md:h-5 text-primary-red" />
                  </button>
                )}
              </div>
            ))}

            <p className="text-xs text-gray-500">
              Gambar akan tampil sebagai sponsor yang bekerja sama dengan MiJurnal
            </p>
          </div>
        </form>
      </div>

      <div className={`${CARD_STYLES.ACTION} mt-6`}>
        <ActionButtons
          onSave={submitAndBack}
          onCancel={() => navigate(-1)}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default SponsorPage;
