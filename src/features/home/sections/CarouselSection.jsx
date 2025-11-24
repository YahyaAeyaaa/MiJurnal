import React, { useState, useEffect } from "react";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import { AnimatePresence, motion } from "framer-motion";
import CarouselComponent from "../components/CarouselComponent";
import { useHero } from "../../admin/beranda/hooks/useHero";
import LoadingSpinner from "../../../components/LoadingSpinner";
import { SECTION_IDS } from "../../../constants/sections";

export default function CarouselSection() {
  const { heroes, loading: loadingHeroes } = useHero(SECTION_IDS.LANDING_PAGE);
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === heroes.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? heroes.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (!heroes || heroes.length === 0) return; 

    const timer = setInterval(nextSlide, 10000);
    return () => clearInterval(timer);
  }, [heroes]); 

  console.log("heroes:", heroes, "loading:", loadingHeroes);

  if (loadingHeroes || !heroes || heroes.length === 0) return <LoadingSpinner />;

  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={heroes[current].id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
          >
            <CarouselComponent {...heroes[current]} />
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-primary-red shadow-md p-1.5 md:p-2 rounded-full hover:bg-primary-orange hover:scale-105 transition-all duration-200 z-10"
      >
        <IoIosArrowBack className="text-sm md:text-xl text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-primary-red shadow-md p-1.5 md:p-2 rounded-full hover:bg-primary-orange hover:scale-105 transition-all duration-200 z-10"
      >
        <IoIosArrowForward className="text-sm md:text-xl text-white" />
      </button>   
    </section>
  );
}
