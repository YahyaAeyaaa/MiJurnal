import { useState } from "react";
import Button from "../../../../components/common/Button";
import InfoBar from "../../../../components/common/InfoBar";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import { useNavigate } from "react-router-dom";
import { Toasts } from "../../../../utils/Toast";
import { IoAddCircleOutline } from "react-icons/io5";
import HeroTable from "../components/HeroTable";
import heroDataJson from "../data/heroData.json"
import HeroAddModal from "../components/HeroAddModal";
import HeroEditModal from "../components/HeroEditModal";
import DeleteConfirmModal from "../../../../components/DeleteConfirmModal";

export default function HeroSectionPage() {
  const navigate = useNavigate();
  const [heroData, setHeroData] = useState(heroDataJson);
  const [openAdd, setOpenAdd] = useState()
  const [openEdit, setOpenEdit] = useState()
  const [selectedHero, setSelectedHero] = useState()
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState()
  const MAX_SLIDES = 5;
  
  const handleEditHero = (hero) => {
    setSelectedHero(hero);
    setOpenEdit(true);
  };

  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true);
  };

  const handleSave = () => {
    Toasts(
      "success",
      3000,
      "Berhasil disimpan!",
      "Data hero section telah disimpan."
    );
  };

  const handleView = (item) => {
    navigate(`/admin/beranda/hero-section/${item.id}`); 
  };

  const handleAddHero = () => {
    if (heroData.length >= MAX_SLIDES) {
      Toasts(
        "error",
        3000,
        "Maksimal Hero tercapai!",
        "Kamu hanya bisa menambahkan 5 Hero."
      );
      return;
    }
    setOpenAdd(true);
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
      />

      <div className="p-7.5 bg-white rounded-[10px]">
        <div className="flex items-center justify-end mb-4">
          <button
            onClick={handleAddHero}
            type="button"
            className="flex items-center gap-1 inter text-xs md:text-[15px] font-medium group"
          >
            <IoAddCircleOutline className="h-3 w-3 md:w-5 md:h-5 text-primary-red" />
            <span className="relative bg-gradient-to-b from-primary-orange to-primary-red bg-clip-text text-transparent after:content-[''] after:absolute after:left-0 after:-bottom-[2px] after:w-0 after:h-[1px] after:bg-gradient-to-r after:from-[#E45E14] after:to-[#CA2323] group-hover:after:w-full after:transition-all after:duration-300">
              Tambah Slide
            </span>
          </button>
        </div>

        <HeroTable
          data={heroData}
          onView={handleView}
          onEdit={handleEditHero}
          onDelete={handleDeleteClick} 
        />
      </div>

      <div className="flex flex-col sm:flex-row justify-end items-start sm:items-center p-5 bg-white rounded-[10px] gap-3">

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

      <HeroAddModal
        isOpen={openAdd}
        onClose={() => setOpenAdd(false)}
      />

      <HeroEditModal
        isOpen={openEdit}
        onClose={() => setOpenEdit(false)}
        hero={selectedHero}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
      />
    </div>
  );
}
