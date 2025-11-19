import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import InfoBar from "../../../../components/common/InfoBar";
import FileInput from "../../../../components/common/FileInput";
import InputField from "../../../../components/common/InputField";
import TextareaField from "../../../../components/common/TextareaField";
import Button from "../../../../components/common/Button";

const HeroSection = () => {
  return (
    <>
      <div className="min-h-screen">
        <div className="mb-6">
          <BreadCrumbs
            manual={[{ label: "Hero Section", path: "/admin/aplikasi/hero-section" }]}
          />
        </div>
        <InfoBar message="Kustomisasi hero section untuk setiap aplikasi. Data backend belum tersedia, gunakan data dummy sementara." />
        <div className="bg-white p-5 rounded-xl mt-6">
          <p className="text-[15px] font-bold text-[#000405]">Hero Section</p>
          <p className="text-[12px] text-[#000405]/60">
            Akan tampil di bagian paling atas halaman detail aplikasi.
          </p>
          <hr className="border-[#D9D9D9]/80 my-6" />
          <FileInput label="Background Image" name="background_image" required />
          <InputField
            label="Masukkan Headline"
            placeholder="Masukkan Headline Landing Page"
            name="title"
            required
          />
          <TextareaField
            label="Description"
            placeholder="Masukkan subheadline sebagai pendukung headline yang Anda buat"
            name="description"
            required
          />
        </div>
        <div className="bg-white p-5 rounded-xl mt-6 text-white flex items-center justify-end">
          <Button className="bg-[#8B8B8B] rounded-xl mx-3 my-2">Kembali</Button>
          <Button className="bg-[#AA494E] rounded-xl mx-3 my-2">Simpan</Button>
        </div>
      </div>
    </>
  );
};

export default HeroSection;