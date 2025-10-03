import { useState } from "react";
import TestimonialCard from "../components/TestimonialCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import testimonials from "../data/dummyTestimonials.json";
import "swiper/css";
import "swiper/css/navigation";
import { highlightMiJurnal } from "../../../utils/highlightMiJurnal";

export default function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!testimonials || testimonials.length === 0) {
    return null; 
  }

  let displayTestimonials = testimonials;
  let enableLoop = false;

  if (testimonials.length === 1) {
    return (
      <section className="py-12 bg-[#FFF3E850] relative">
        <h2 className="text-3xl font-bold text-center mb-10">
         {highlightMiJurnal('Dari Pengguna MiJurnal untuk Anda')}
        </h2>
        <div className="flex justify-center">
          <TestimonialCard testimonial={testimonials[0]} />
        </div>
      </section>
    );
  } else if (testimonials.length <= 3) {
    enableLoop = false;
  } else if (testimonials.length <= 5) {
    displayTestimonials = [...testimonials, ...testimonials];
    enableLoop = true;
  } else {
    enableLoop = true;
  }

  return (
    <section className="py-12 md:py-24 bg-[#FFF3E850] relative">
      <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-10">
        {highlightMiJurnal('Dari Pengguna MiJurnal untuk Anda')}
      </h2>

      <div className="relative md:max-w-7xl md:mx-auto px-6">
       <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={30}
          slidesPerView={1.3} 
          centeredSlides={true}
          loop={enableLoop}
          speed={700}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          onSlideChange={(swiper) =>
            setActiveIndex(swiper.realIndex % testimonials.length)
          }
          breakpoints={{
            0: {
              slidesPerView: 1,     
              centeredSlides: true, 
              spaceBetween: 0,      
            },
            768: {
              slidesPerView: 1,     
              centeredSlides: true,
            },
            1024: {
              slidesPerView: 3,     
              centeredSlides: true,
            },
          }}
          className="!px-4 !py-4"
        >
          {displayTestimonials.map((testimonial, idx) => {
            const realIdx = idx % testimonials.length;
            const isActive = realIdx === activeIndex;

            return (
              <SwiperSlide key={`${realIdx}-${idx}`}>
                <div
                  className={`transition-all duration-500 ease-in-out mx-auto ${
                    isActive ? "scale-105 opacity-100" : "scale-90 opacity-60"
                  }`}
                  style={{ width: "300px" }}
                >
                  <TestimonialCard testimonial={testimonial} />
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {testimonials.length > 1 && (
          <button
            className="custom-prev absolute left-2 top-1/2 -translate-y-1/2 
                      bg-primary-red text-white p-1 md:p-2 rounded-full z-10 
                      transition-all duration-200 ease-in-out
                      hover:bg-primary-orange hover:shadow-lg
                      active:scale-90"
          >
            <ChevronLeft />
          </button>
        )}

        {testimonials.length > 1 && (
          <button
            className="custom-next absolute right-2 top-1/2 -translate-y-1/2 
                      bg-primary-red text-white p-1 md:p-2 rounded-full z-10 
                      transition-all duration-200 ease-in-out
                      hover:bg-primary-orange hover:shadow-lg
                      active:scale-90"
          >
            <ChevronRight />
          </button>
        )}
      </div>
    </section>
  );
}