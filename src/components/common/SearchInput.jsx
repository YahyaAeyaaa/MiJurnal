<<<<<<< HEAD
import { useState, useEffect, useCallback } from "react";
import { Search } from "lucide-react";

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

const SearchInput = ({ onSearch, placeholder = "Telusuri sesuatu..." }) => {
  const [query, setQuery] = useState("");

  const debouncedSearch = useCallback(
    debounce((searchQuery) => {
      if (onSearch) onSearch(searchQuery);
    }, 500),
    [onSearch]
  );

  useEffect(() => {
    debouncedSearch(query);
  }, [query, debouncedSearch]);

  return (
    <div className="w-full max-w-[350px]">
      <div className="relative">
        <Search
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-2 border border-[#D9D9D9] rounded-[7px] inter text-sm text-gray-700 placeholder-[#00000060] focus:outline-none focus:ring-2 focus:ring-primary-orange/10 focus:border-primary-orange"
        />
=======
import React from "react";
import { IoSearch } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
import clsx from "clsx";

const SearchInput = ({
  placeholder = "Cari...",
  value,
  onChange,
  onClear,
  className,
  disabled = false,
  showClear = true,
  size = "md", // sm, md, lg
}) => {
  const handleClear = () => {
    if (onClear) {
      onClear();
    } else if (onChange) {
      onChange({ target: { value: "" } });
    }
  };

  const sizeClasses = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm", 
    lg: "px-5 py-3 text-base"
  };

  const iconSizes = {
    sm: 14,
    md: 16,
    lg: 18
  };

  return (
    <div className={clsx("relative", className)}>
      <div className="relative">
        <IoSearch 
          className={clsx(
            "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400",
            disabled && "text-gray-300"
          )}
          size={iconSizes[size]}
        />
        
        <input
          type="text"
          value={value || ""}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={clsx(
            "w-full border border-[#EBF1F6] rounded-[10px] pl-10 pr-10",
            "placeholder:text-gray-400 placeholder:font-light",
            "focus:outline-none focus:ring-2 focus:ring-primary-orange/10 focus:border-primary-orange",
            "transition-all duration-200",
            sizeClasses[size],
            disabled && "bg-gray-50 cursor-not-allowed",
            !disabled && "hover:border-gray-300"
          )}
        />

        {showClear && value && !disabled && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <IoClose size={iconSizes[size]} />
          </button>
        )}
>>>>>>> main
      </div>
    </div>
  );
};

export default SearchInput;
