import { FaCalendar } from "react-icons/fa";
import { IoEyeSharp } from "react-icons/io5";
import NewsItem from "../components/NewsItem";
import newsData from '../data/newsData.json';

export default function PreviewNews() {
  return (
    <section className="bg-white py-20 max-w-7xl mx-auto">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 relative">
          <img
            src={newsData[0].image}
            alt={newsData[0].title}
            className="w-full h-[400px] object-cover rounded-2xl"
          />

          <div className="absolute inset-0 bg-black/40 rounded-2xl flex flex-col justify-end p-6">
            <span className="bg-red-600 text-white text-xs p-[6px] font-bold text-[10px] uppercase rounded-[5px] w-fit mb-3">
              {newsData[0].category}
            </span>
            <h2 className="text-white text-xl md:text-3xl max-w-md font-extrabold mb-2">
              {newsData[0].title}
            </h2>
            <div className="flex items-center text-white text-[9px] md:text-xs font-bold uppercase gap-4">
              <span>Oleh {newsData[0].author}</span>
              <span className="flex items-center gap-1">
                <FaCalendar /> {newsData[0].date}
              </span>
              <span className="flex items-center gap-1 normal-case">
                <IoEyeSharp /> DILIHAT: {newsData[0].views}x
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          {newsData.slice(1,4).map((item) => (
            <NewsItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
