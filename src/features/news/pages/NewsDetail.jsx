import React from "react";
import { useParams } from "react-router-dom";
import newsData from "../data/newsData.json"; 
import { IoEyeSharp } from "react-icons/io5";
import { FaCalendar, FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import HtmlText from "../../../utils/HtmlText";
import Button from "../../../components/common/Button";
import RelatedNews from "../components/RelatedNews";

export default function NewsDetail() {
  const { slug } = useParams();

  const news = newsData.find((item) => item.slug === slug);

  return (
    <section className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-5 gap-10 max-w-7xl">
      <div className="md:col-span-3">
        <img
          src={news.image}
          alt={news.title}
          className="w-full rounded-[10px] mb-6 object-cover min-h-[415px]"
        />

        <div className="flex items-center gap-3 text-xs font-bold text-black/50 mb-4 uppercase">
          <span className="flex items-center gap-1">
            Oleh <span className="text-black">{news.author}</span>
          </span>
          <span className="flex items-center gap-1">
            <FaCalendar /> {news.date}
          </span>
          <span className="flex items-center gap-1 normal-case">
            <IoEyeSharp /> DILIHAT: {news.views}x
          </span>
        </div>

        <h1 className="text-2xl md:text-[30px] font-extrabold text-black mb-4">
          {news.title}
        </h1>

        <HtmlText
          html={news.description}
          className="text-black text-base md:text-lg leading-normal space-y-4"
        />

        <div className="flex gap-2 flex-wrap mt-2">
          {news.tags.map((tag, i) => (
            <span key={i} className="text-sm md:text-base text-black/50">
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex justify-between items-center mt-6 md:mt-10 gap-3">
          <Button
            to="/berita"
            className="bg-gradient-to-r from-primary-orange to-primary-red text-white text-[12px] md:text-[13px] font-bold py-2.5 px-4 md:py-3 md:px-5 rounded-lg md:rounded-xl hover:opacity-90 flex items-center gap-1"
            leftIcon={<FaArrowLeft />}
          >
            Kembali ke List
          </Button>

          <Button
            to="/berita/next"
            className="bg-gradient-to-r from-primary-orange to-primary-red text-white text-[12px] md:text-[13px] font-bold py-2.5 px-4 md:py-3 md:px-5 rounded-lg md:rounded-xl hover:opacity-90 flex items-center gap-1 text-right"
            rightIcon={<FaArrowRight />}
          >
            Baca Berita Selanjutnya
          </Button>
        </div>
      </div>

      <div className="md:col-span-2 max-w-md">
        <RelatedNews />
      </div>
    </section>
  );
}
