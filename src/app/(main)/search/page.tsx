"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { recipes } from "@/data/recipes";
import FilterSheet from "@/components/FilterSheet";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const filteredRecipes = hasSearched
    ? recipes.filter((r) => r.title.toLowerCase().includes(query.toLowerCase()))
    : recipes;

  const handleSearch = (value: string) => {
    setQuery(value);
    setHasSearched(value.length > 0);
  };

  return (
    <div className="relative max-w-[430px] mx-auto min-h-dvh bg-white pb-[120px] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-[30px] pt-[54px]">
        {hasSearched && (
          <button onClick={() => handleSearch("")} className="cursor-pointer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" />
              <path d="M12 19l-7-7 7-7" />
            </svg>
          </button>
        )}
        <h1 className="text-[18px] font-semibold text-black flex-1 text-center">Search recipes</h1>
        {hasSearched && <div className="w-[20px]" />}
      </div>

      {/* Search bar */}
      <div className="flex items-center gap-[10px] mx-[30px] mt-[20px]">
        <div className="flex-1 h-[40px] flex items-center gap-[10px] px-[15px] rounded-[10px] bg-white border border-[#D9D9D9]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D9D9D9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search recipe"
            className="flex-1 text-[11px] text-black placeholder:text-[#D9D9D9] outline-none bg-transparent"
          />
        </div>
        <button
          onClick={() => setIsFilterOpen(true)}
          className="w-[40px] h-[40px] bg-[#129575] rounded-[10px] flex items-center justify-center flex-shrink-0 cursor-pointer"
        >
          <Image src="/icons/filter.svg" alt="Filter" width={20} height={20} />
        </button>
      </div>

      {/* Section label */}
      <div className="flex items-center justify-between px-[30px] mt-[20px] mb-[15px]">
        <h2 className="text-[16px] font-semibold text-black">
          {hasSearched ? "Search Result" : "Recent Search"}
        </h2>
        {hasSearched && (
          <span className="text-[11px] text-[#A9A9A9]">{filteredRecipes.length} results</span>
        )}
      </div>

      {/* Recipe grid */}
      <div className="grid grid-cols-2 gap-[15px] px-[30px]">
        {filteredRecipes.map((recipe) => (
          <Link key={recipe.id} href={`/recipe/${recipe.id}`} className="block">
            <div className="aspect-square rounded-[10px] overflow-hidden relative">
              <Image src={recipe.image} alt={recipe.title} fill className="object-cover" sizes="(max-width: 430px) 50vw, 200px" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              {/* Rating badge */}
              <div className="absolute top-[8px] right-[8px] flex items-center gap-[4px] bg-[#FFE1B3] rounded-full px-[8px] py-[3px]">
                <Image src="/icons/star.svg" alt="" width={10} height={10} />
                <span className="text-[11px] text-black">{recipe.rating}</span>
              </div>

              {/* Bottom content */}
              <div className="absolute bottom-[10px] left-[10px] right-[10px]">
                <p className="text-[11px] font-semibold text-white leading-tight line-clamp-2">{recipe.title}</p>
                <div className="flex items-center gap-[5px] mt-[5px]">
                  <span className="text-[8px] text-white/80">By {recipe.creator}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Filter Sheet */}
      <FilterSheet
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={() => setIsFilterOpen(false)}
      />

      {/* Bottom Nav Bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-30">
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 -top-[24px] z-10">
            <button className="w-[48px] h-[48px] bg-[#129575] rounded-full flex items-center justify-center shadow-lg cursor-pointer">
              <svg width="21" height="21" viewBox="0 0 21 21" fill="none">
                <path d="M10.5 4.5V16.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <path d="M4.5 10.5H16.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="bg-white rounded-t-[20px] shadow-[0_-4px_20px_rgba(0,0,0,0.06)] px-[20px] pt-[16px] pb-[34px]">
            <div className="grid grid-cols-5">
              <Link href="/home" className="flex flex-col items-center gap-[4px] justify-self-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M9.02 2.84L3.63 7.04C2.73 7.74 2 9.23 2 10.36V17.77C2 20.09 3.89 21.99 6.21 21.99H17.79C20.11 21.99 22 20.09 22 17.78V10.5C22 9.29 21.19 7.74 20.2 7.05L14.02 2.72C12.62 1.74 10.37 1.79 9.02 2.84Z" stroke="#D9D9D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 17.99V14.99" stroke="#D9D9D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-[10px] text-[#B0B0B0]">Home</span>
              </Link>
              <Link href="/saved" className="flex flex-col items-center gap-[4px] justify-self-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12.89 5.88H5.11C3.4 5.88 2 7.28 2 8.99V20.35C2 21.8 3.04 22.42 4.31 21.71L8.24 19.52C8.66 19.29 9.34 19.29 9.75 19.52L13.68 21.71C14.96 22.42 15.99 21.8 15.99 20.35V8.99C16 7.28 14.6 5.88 12.89 5.88Z" stroke="#D9D9D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M16 8.99V20.35C16 21.8 14.96 22.42 13.69 21.71L9.76 19.52C9.34 19.29 8.66 19.29 8.24 19.52L4.31 21.71C3.04 22.42 2 21.8 2 20.35V8.99C2 7.28 3.4 5.88 5.11 5.88H12.89C14.6 5.88 16 7.28 16 8.99Z" stroke="#D9D9D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M22 5.11V16.47C22 17.92 20.96 18.54 19.69 17.83L16 15.77V8.99C16 7.28 14.6 5.88 12.89 5.88H8V5.11C8 3.4 9.4 2 11.11 2H18.89C20.6 2 22 3.4 22 5.11Z" stroke="#D9D9D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-[10px] text-[#B0B0B0]">Saved</span>
              </Link>
              <div />
              <button className="flex flex-col items-center gap-[4px] cursor-pointer justify-self-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12.02 2.91C8.71 2.91 6.02 5.6 6.02 8.91V11.8C6.02 12.41 5.76 13.34 5.45 13.86L4.3 15.77C3.59 16.95 4.08 18.26 5.38 18.7C9.69 20.14 14.34 20.14 18.65 18.7C19.86 18.3 20.39 16.87 19.73 15.77L18.58 13.86C18.28 13.34 18.02 12.41 18.02 11.8V8.91C18.02 5.61 15.32 2.91 12.02 2.91Z" stroke="#D9D9D9" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" />
                  <path d="M13.87 3.2C13.56 3.11 13.24 3.04 12.91 3C11.95 2.88 11.03 2.95 10.17 3.2C10.46 2.46 11.18 1.94 12.02 1.94C12.86 1.94 13.58 2.46 13.87 3.2Z" stroke="#D9D9D9" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M15.02 19.06C15.02 20.71 13.67 22.06 12.02 22.06C11.2 22.06 10.44 21.72 9.9 21.18C9.36 20.64 9.02 19.88 9.02 19.06" stroke="#D9D9D9" strokeWidth="1.5" strokeMiterlimit="10" />
                </svg>
                <span className="text-[10px] text-[#B0B0B0]">Notif</span>
              </button>
              <Link href="/profile" className="flex flex-col items-center gap-[4px] justify-self-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12.16 10.87C12.06 10.86 11.94 10.86 11.83 10.87C9.45 10.79 7.56 8.84 7.56 6.44C7.56 3.99 9.54 2 12 2C14.45 2 16.44 3.99 16.44 6.44C16.43 8.84 14.54 10.79 12.16 10.87Z" stroke="#D9D9D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M7.16 14.56C4.74 16.18 4.74 18.82 7.16 20.43C9.91 22.27 14.42 22.27 17.17 20.43C19.59 18.81 19.59 16.17 17.17 14.56C14.43 12.73 9.92 12.73 7.16 14.56Z" stroke="#D9D9D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-[10px] text-[#B0B0B0]">Profile</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
