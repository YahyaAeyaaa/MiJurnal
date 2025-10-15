import { AlignJustify, ChevronDown } from "lucide-react";

export default function Navbar({ toggleSidebar, isSidebarOpen, isMobile }) {
  return (
    <header
      className={`fixed top-0 right-0 h-[70px] bg-white shadow-sm z-20 flex items-center justify-between px-6 transition-all duration-500 ease-in-out
      ${isMobile ? "left-0" : isSidebarOpen ? "left-[275px]" : "left-[64px]"}`}
    >
      <button
        onClick={toggleSidebar}
        className="lg:hidden p-2 rounded-md hover:bg-gray-100"
      >
        <AlignJustify className="text-gray-700" size={22} />
      </button>

      <div className="flex items-center justify-end gap-3 w-full">
        <div className="flex flex-col items-end leading-tight">
          <span className="nunito-sans font-bold text-[#000405] text-[13px]">
            Albus Dumbledor
          </span>
          <span className="text-[10px] font-semibold nunito-sans text-[#000405]/50">
            albusdumbledor@gmail.com
          </span>
        </div>

        <div className="flex items-center gap-1">
          <img
            src="/images/catphoto.jpeg"
            alt="User"
            className="w-10 h-10 md:w-12.5 md:h-12.5 rounded-full border-none"
          />
          <ChevronDown size={25} className="text-[#000405]/50" />
        </div>
      </div>
    </header>
  );
}
