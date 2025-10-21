import { useState } from "react";
import Button from "../../../../components/common/Button";
import SlideCard from "../../../../components/common/SlideCard";
import InfoBar from "../../../../components/common/InfoBar";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import { useNavigate } from "react-router-dom";
import { Toasts } from "../../../../utils/Toast";

export default function HeroSectionPage() {
  const navigate = useNavigate();
  const MAX_SLIDES = 5;
  const MIN_SLIDES = 1;

  const [slides, setSlides] = useState([
    { image: "", headline: "", subheadline: "", cta: "" },
  ]);

  const handleChange = (e, index, field) => {
    const newSlides = [...slides];
    newSlides[index][field] = e.target.value;
    setSlides(newSlides);
  };

  const addSlide = () => {
    if (slides.length >= MAX_SLIDES) {
      Toasts(
        "warning",
        3000,
        "Maksimal slide tercapai!",
        "Kamu hanya bisa menambahkan 5 slide."
      );
      return;
    }
    setSlides([
      ...slides,
      { image: "", headline: "", subheadline: "", cta: "" },
    ]);
  };

  const removeSlide = (index) => {
    if (slides.length <= MIN_SLIDES) {
      Toasts(
        "warning",
        3000,
        "Minimal 1 slide harus ada!",
        "Kamu tidak bisa menghapus semua slide."
      );
      return;
    }

    const newSlides = slides.filter((_, i) => i !== index);
    setSlides(newSlides);
  };

  const handleSave = () => {
    Toasts(
      "success",
      3000,
      "Berhasil disimpan!",
      "Data hero section telah disimpan."
    );
    console.log("Data disimpan:", slides);
  };

  return (
    <div className="flex flex-col gap-6 max-w-7xl">
      <BreadCrumbs manual={[{ label: "Hero Section" }]} />

      <InfoBar
        message={
          <>
            Hero Section mendukung maksimal hingga{" "}
            <span className="bg-gradient-to-b from-[#E45E14] to-[#CA2323] bg-clip-text text-transparent font-semibold">
              {MAX_SLIDES} slide
            </span>
            . Tekan{" "}
            <span className="bg-gradient-to-b from-[#E45E14] to-[#CA2323] bg-clip-text text-transparent font-semibold">
              Tambah Slide
            </span>{" "}
            untuk menambahkan slide baru.
          </>
        }
        showButton={true}
        buttonText="Tambah Slide"
        onButtonClick={addSlide}
      />

      {slides.map((slide, index) => (
        <SlideCard
          key={index}
          index={index}
          formData={slide}
          handleChange={handleChange}
          handleRemove={() => removeSlide(index)}
        />
      ))}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-5 bg-white rounded-[10px] gap-3">
        <p className="text-[13px] font-medium inter text-[#8B8B8B] text-left">
          Slide yang digunakan:{" "}
          <span>
            {slides.length} / {MAX_SLIDES} Slide
          </span>
        </p>

        <div className="flex gap-3 self-end sm:self-auto">
          <Button
            onClick={() => navigate(-1)}
            className="bg-[#8B8B8B] text-[13px] font-bold rounded-lg hover:bg-gray-500 text-white"
          >
            Kembali
          </Button>
          <Button
            onClick={handleSave}
            className="bg-[#AA494E] text-[13px] font-bold rounded-lg hover:bg-[#B21E1E] text-white"
          >
            Simpan
          </Button>
        </div>
      </div>
    </div>
  );
}
