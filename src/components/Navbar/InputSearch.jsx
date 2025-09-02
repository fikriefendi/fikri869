"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";

const InputSearch = () => {
  const searchRef = useRef(null);
  const router = useRouter();

  const handleSearch = (event) => {
    if (event.key === "Enter" || event.type === "click") {
      event.preventDefault();

      const keyword = searchRef.current?.value?.trim();
      if (!keyword) return;

      router.push(`/search/${encodeURIComponent(keyword)}`);
    }
  };

  return (
    <div className="bg-blue-400 mt-2 md:mt-0 rounded px-2 flex items-center">
      <input
        type="text"
        placeholder="Cari Anime..."
        className="px-2 py-1 focus:outline-none rounded text-white placeholder-white flex-1"
        ref={searchRef}
        onKeyDown={handleSearch}
      />
      <button className="ml-2 cursor-pointer" onClick={handleSearch}>
        <MagnifyingGlassIcon className="w-6 h-6 text-white" />
      </button>
    </div>
  );
};

export default InputSearch;
