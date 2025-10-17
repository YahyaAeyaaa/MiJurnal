import React, { useRef } from "react";

export default function ColorPicker({ color, setColor, label, styleLabel, name, required }) {
  const colorInputRef = useRef(null);

  const handleInputClick = () => {
    colorInputRef.current.click();
  };

  return (
    <div className="relative w-full">
        {label && (
        <label
          htmlFor={name}
          className={`block inter text-[13px] font-regular text-black mb-1 ${styleLabel}`}
        >
          {label} {required && <span className="text-primary-orange">*</span>}
        </label>
      )}
      <div
        className="absolute left-2 top-10.5 -translate-y-1/2 w-5 h-5 rounded-sm border border-[#dfdfdf]"
        style={{ backgroundColor: color }}
      ></div>

      <input
        type="text"
        value={color}
        onClick={handleInputClick}
        readOnly
        placeholder="Pilih warna"
        className="w-full pl-10 pr-8 py-2 rounded-[10px] border border-[#EBF1F6] cursor-pointer text-sm placeholder:text-xs placeholder:text-[#8B8B8B]/70 placeholder:font-light focus:outline-none focus:ring-2 focus:ring-primary-orange/10 focus:border-primary-orange"
      />

      <input
        type="color"
        ref={colorInputRef}
        value={color}
        onChange={(e) => setColor(e.target.value)}
        className="absolute inset-0 opacity-0 cursor-pointer"
      />
    </div>
  );
}
