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
      </div>
    </div>
  );
};

export default SearchInput;
