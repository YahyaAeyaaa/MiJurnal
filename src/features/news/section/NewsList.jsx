import NewsCard from "../components/NewsCard";
import Pagination from "../../../components/Pagination";
import { useState } from "react";
import newsData from '../data/newsData.json'

export default function NewsList() {
  const [currentPage, setCurrentPage] = useState(1);
  const newsPerPage = 3;
  const totalPages = Math.ceil(newsData.length / newsPerPage);

  const indexOfLast = currentPage * newsPerPage;
  const indexOfFirst = indexOfLast - newsPerPage;
  const currentNews = newsData.slice(indexOfFirst, indexOfLast);

  return (
    <section className=" py-12">
      <div className="container max-w-7xl mx-auto px-6">

        <div className="flex items-center gap-0 mb-6">
          <h2 className="text-lg md:text-[35px] font-bold text-black mr-2">
            Berita Terbaru
          </h2>
          <span className="w-[10px] h-[10px] bg-primary-red rounded-full gap-0"></span>
          <div className="flex-1 h-[0.5px] bg-black/50"></div>
        </div>

        <div className="flex flex-col gap-10">
          {currentNews.map((news) => (
            <NewsCard key={news.id} news={news} />
          ))}
        </div>

        <div className="mt-10">  
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </div>   
      </div>
    </section>
  );
}