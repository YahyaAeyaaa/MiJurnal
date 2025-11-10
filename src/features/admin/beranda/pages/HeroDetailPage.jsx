import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import BreadCrumbs from "../../../../components/common/BreadCrumbs";
import Button from "../../../../components/common/Button";
import data from "../data/heroData.json";
import { highlightMiJurnal } from "../../../../utils/highlightMiJurnal";

const HeroDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const hero = data.find((item) => item.id === parseInt(id));

  if (!hero) {
    return (
      <div className="p-8 text-center text-gray-500">
        Data hero tidak ditemukan.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <BreadCrumbs manual={[
            { label: 'Hero Section', path: '/admin/beranda/hero-section' },
            { label: 'Detail Hero Section' },]} />

      <div className="p-8 bg-white rounded-[10px]">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10 max-w-[725px]">
          <img
            src={hero.image}
            alt={hero.headline}
            className="w-[180px] md:w-[230px] object-contain"
          />

          <p
            className="text-[#1F1C14] font-medium text-lg md:text-[24px] leading-snug md:leading-[1.4]"
          > {highlightMiJurnal(hero.headline)} </p>
        </div>

        <div className="mt-4 flex flex-col gap-4">
          <p className="text-[#1F1C14] text-base md:text-[20px] leading-relaxed">
            {hero.subheadline}
          </p>

          <Button className="w-fit bg-primary-red text-[13px] font-bold rounded-lg hover:bg-[#B21E1E] text-white">
            {hero.cta_button}
          </Button>
        </div>
      </div>

      <div className="flex justify-end p-5 bg-white rounded-[10px]">
        <Button
          onClick={() => navigate(-1)}
          className="bg-[#8B8B8B] text-[13px] font-bold rounded-lg hover:bg-gray-500 text-white"
        >
          Kembali
        </Button>
      </div>
    </div>
  );
};

export default HeroDetailPage;
