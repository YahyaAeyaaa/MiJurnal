import React from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="flex justify-center mt-10">
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`w-8 h-8 flex items-center justify-center rounded-full border text-sm ${
            currentPage === 1
              ? "text-[#33065650] border-[#33065650] cursor-not-allowed"
              : "text-[#33065670] border-[#33065670] hover:bg-[#33065610]"
          }`}
        >
          <FaChevronLeft size={12} />
        </button>

        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-8 h-8 flex items-center justify-center rounded-full border text-sm transition-all ${
              currentPage === page
                ? "bg-[#E45E14] text-white border-[#E45E14]"
                : "text-[#33065670] border-[#33065670] hover:bg-[#33065610]"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`w-8 h-8 flex items-center justify-center rounded-full border text-sm ${
            currentPage === totalPages
              ? "text-[#33065650] border-[#33065650] cursor-not-allowed"
              : "text-[#33065670] border-[#33065670] hover:bg-[#33065610]"
          }`}
        >
          <FaChevronRight size={12} />
        </button>
      </div>
    </div>
  );
}
