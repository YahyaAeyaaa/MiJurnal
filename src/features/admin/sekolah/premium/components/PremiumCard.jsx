import { FaRegCircleCheck } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

export default function PremiumCard({
  title,
  subtitle,
  price,
  period = "",
  featuresLeft = [],
  featuresRight = [],
  buttonText,
  isFree = false,
}) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (isFree) return;
    navigate("/sekolah/checkout-premium");
  };

  return (
    <div
  className={`relative z-10 bg-white rounded-3xl p-8 w-full max-w-[1200px] mx-auto shadow-[0_4px_12px_rgba(0,0,0,0.06)] overflow-hidden border ${
    isFree ? "border-[#E0E0E0]" : "border-[#E7E7E7]"
  }`}
>

      {/* Background art */}
      <img
        src="/images/box2.png"
        className="absolute right-0 bottom-0 w-[420px] opacity-50 pointer-events-none"
      />
      <img
        src="/images/box1.png"
        className="absolute right-10 top-0 w-[380px] opacity-50 pointer-events-none"
      />

      {/* Title + Price */}
      <div className="flex justify-between items-start relative z-10">
        <h3
          className={`text-[20px] font-bold ${
            isFree ? "text-[#4B4B4B]" : "text-[#D3322A]"
          }`}
        >
          {title}
        </h3>

        <p
          className={`font-bold text-[22px] whitespace-nowrap ${
            isFree ? "text-[#4B4B4B]" : "text-[#D3322A]"
          }`}
        >
          {price}
          {period && (
            <span className="text-[14px] text-[#888] ml-1 font-normal">
              {period}
            </span>
          )}
        </p>
      </div>

      {/* Subtitle */}
      <p className="text-[14px] text-[#666] mt-1 relative z-10">{subtitle}</p>

      {/* Features */}
      <div className="grid grid-cols-2 gap-x-10 gap-y-3 text-[14px] text-[#333] mt-6 relative z-10">
        <div className="flex flex-col gap-3">
          {featuresLeft.map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <FaRegCircleCheck className="text-[#3F3F3F] w-4 h-4" />
              {item}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          {featuresRight.map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <FaRegCircleCheck className="text-[#3F3F3F] w-4 h-4" />
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* BUTTON — Pojok kanan bawah */}
      <button
  onClick={handleClick}
  className={`absolute bottom-6 right-6 px-12 py-3 rounded-full text-[12px] font-semibold shadow-sm z-50 ${
    isFree
      ? "bg-[#B8B8B8] text-white cursor-default"
      : "bg-gradient-to-b from-[#FBB040] to-[#D23027] text-white hover:opacity-90"
  }`}
>
  {buttonText}
</button>


    </div>
  );
}