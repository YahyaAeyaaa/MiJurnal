import React from "react";
import { FaCalendar } from "react-icons/fa";
import { IoEyeSharp } from "react-icons/io5";
import NewsItem from "./NewsItem";
import related from '../data/newsData.json'

export default function RelatedNews() {
  return (
    <aside>
      <div className="flex items-center mb-4 md:mb-6">
        <h2 className="text-[20px] font-bold text-black mr-2 md:text-[25px]">
          Berita Lainnya
        </h2>
        <span className="w-2.5 h-2.5 bg-primary-red rounded-full"></span>
        <div className="flex-1 h-[0.5px] bg-black/50"></div>
      </div>

      <div className="flex flex-col gap-4 md:gap-5">
        {related.slice(0, 3).map((item) => (
          <NewsItem key={item.id} item={item} />
        ))}
      </div>
    </aside>
  );
}
