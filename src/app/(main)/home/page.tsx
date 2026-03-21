"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import FilterSheet from "@/components/FilterSheet";

const textCategories = ["All", "Indian", "Italian", "Asian", "Chinese", "Local Dish"];
const pillCategories = ["All", "Indian", "Italian", "Asian", "Chinese"];

const dishCards = [
  { title: "Classic Greek Salad", time: "15 Mins", rating: "4.5", image: "/images/food/dish-1.png" },
  { title: "Crunchy Nut Coleslaw", time: "20 Mins", rating: "3.5", image: "/images/food/dish-2.png" },
  { title: "Pasta Primavera", time: "25 Mins", rating: "3.0", image: "/images/food/dish-3.png" },
  { title: "Chicken Teriyaki", time: "30 Mins", rating: "4.5", image: "/images/food/dish-4.png" },
  { title: "Stir-fry Vegetables", time: "20 Mins", rating: "4.5", image: "/images/food/dish-5.png" },
];

const newRecipes = [
  { title: "Steak with tomato sauce and bulgur rice.", time: "20 mins", rating: 5, creator: "James Milner", image: "/images/food/recipe-1.png" },
  { title: "Pilaf sweet with lamb-and-raisins", time: "20 mins", rating: 4, creator: "Laura wilson", image: "/images/food/dish-3.png" },
  { title: "Rice Pilaf, Broccoli and Chicken", time: "20 mins", rating: 5, creator: "Lucas Moura", image: "/images/food/dish-4.png" },
  { title: "Chicken meal with sauce", time: "20 mins", rating: 4, creator: "Issabella Ethan", image: "/images/food/dish-5.png" },
  { title: "Stir-fry chicken with broccoli in sweet and sour sauce and rice.", time: "20 mins", rating: 3, creator: "Miquel Ferran", image: "/images/food/dish-2.png" },
];

export default function HomePage() {
  const [activeTextTab, setActiveTextTab] = useState("All");
  const [activePillTab, setActivePillTab] = useState("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <div className="relative max-w-[430px] mx-auto min-h-dvh bg-white pb-[120px] overflow-hidden">
      {/* Header */}
      <div className="relative flex items-start justify-between px-[30px] pt-[54px]">
        <div>
          <h1 className="text-[20px] font-semibold text-black leading-tight">Hello Jega</h1>
          <p className="text-[11px] text-[#A9A9A9] mt-[5px]">What are you cooking today?</p>
        </div>
        <div className="w-[40px] h-[40px] rounded-full bg-[#FFCE80] flex-shrink-0" />
      </div>

      {/* Search bar */}
      <div className="flex items-center gap-[10px] mx-[30px] mt-[30px]">
        <Link href="/search" className="flex-1 h-[40px] flex items-center gap-[10px] px-[15px] rounded-[10px] bg-white border border-[#D9D9D9]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D9D9D9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <span className="text-[11px] text-[#D9D9D9]">Search recipe</span>
        </Link>
        <button onClick={() => setIsFilterOpen(true)} className="w-[40px] h-[40px] bg-[#129575] rounded-[10px] flex items-center justify-center flex-shrink-0 cursor-pointer">
          <Image src="/icons/filter.svg" alt="Filter" width={20} height={20} />
        </button>
      </div>

      {/* Text category tabs */}
      <div className="mt-[20px] overflow-x-auto scrollbar-hide">
        <div className="flex gap-[20px] px-[30px] whitespace-nowrap">
          {textCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTextTab(cat)}
              className={`pb-[5px] text-[14px] border-b-2 cursor-pointer transition-colors ${
                activeTextTab === cat
                  ? "text-black font-semibold border-[#129575]"
                  : "text-[#A9A9A9] font-normal border-transparent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Pill category tabs */}
      <div className="mt-[20px] overflow-x-auto scrollbar-hide">
        <div className="flex gap-[10px] px-[30px] whitespace-nowrap">
          {pillCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActivePillTab(cat)}
              className={`px-[20px] py-[7px] rounded-[10px] text-[11px] cursor-pointer transition-colors ${
                activePillTab === cat
                  ? "bg-[#129575] text-white"
                  : "bg-white text-[#71B1A1] border border-[#71B1A1]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Dish Cards */}
      <div className="mt-[20px] overflow-x-auto scrollbar-hide">
        <div className="flex gap-[15px] px-[30px] pb-[15px]">
          {dishCards.map((card, i) => (
            <div key={i} className="flex-shrink-0 w-[150px] flex flex-col items-center relative pt-[55px]">
              {/* Rating badge — top-right, overlapping image */}
              <div className="absolute top-[40px] right-0 z-20 flex items-center gap-[4px] bg-[#FFE1B3] rounded-full px-[8px] py-[3px]">
                <Image src="/icons/star.svg" alt="" width={10} height={10} />
                <span className="text-[11px] text-black">{card.rating}</span>
              </div>

              {/* Circular food image */}
              <div className="w-[109px] h-[109px] rounded-full bg-[#C1C1C1] z-10 absolute top-0 overflow-hidden">
                <Image src={card.image} alt={card.title} fill className="object-cover" sizes="109px" />
              </div>

              {/* Card body */}
              <div className="w-full h-[176px] bg-[#F1F1F1] rounded-[12px] pt-[60px] px-[12px] pb-[12px] flex flex-col items-center relative">
                {/* Title */}
                <p className="text-[14px] font-semibold text-[#484848] text-center leading-tight line-clamp-2">
                  {card.title}
                </p>

                <div className="mt-auto w-full flex items-end justify-between">
                  {/* Time info */}
                  <div>
                    <p className="text-[11px] text-[#A9A9A9]">Time</p>
                    <p className="text-[11px] text-[#484848] font-semibold">{card.time}</p>
                  </div>

                  {/* Bookmark icon — bottom-right */}
                  <div className="w-[24px] h-[24px] bg-white rounded-full flex items-center justify-center">
                    <Image src="/icons/bookmark.svg" alt="" width={12} height={12} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Recipes Header */}
      <div className="flex items-center justify-between px-[30px] mt-[25px]">
        <h2 className="text-[16px] font-semibold text-black">New Recipes</h2>
        <span className="text-[14px] text-[#A9A9A9] cursor-pointer">See All</span>
      </div>

      {/* New Recipe Cards */}
      <div className="mt-[15px] overflow-x-auto scrollbar-hide">
        <div className="flex gap-[15px] px-[30px] pb-[20px] pt-[16px]">
          {newRecipes.map((recipe, i) => (
            <div key={i} className="flex-shrink-0 w-[270px] relative pt-[16px]">
              {/* Circular food image — RIGHT side, overlaps top of card */}
              <div className="absolute top-0 right-[10px] w-[86px] h-[86px] rounded-full bg-[#C1C1C1] z-10 overflow-hidden">
                <Image src={recipe.image} alt={recipe.title} fill className="object-cover" sizes="86px" />
              </div>

              {/* Card body */}
              <div className="w-full h-[95px] bg-white rounded-[10px] shadow-[0_2px_10px_rgba(0,0,0,0.08)] pr-[110px] pl-[10px] py-[10px] flex flex-col justify-between">
                {/* Title */}
                <p className="text-[14px] font-semibold text-[#484848] leading-tight line-clamp-1">
                  {recipe.title}
                </p>

                {/* Stars */}
                <div className="flex gap-[2px]">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <Image
                      key={si}
                      src="/icons/star.svg"
                      alt=""
                      width={12}
                      height={12}
                      className={si >= recipe.rating ? "opacity-30" : ""}
                    />
                  ))}
                </div>

                {/* Creator on left, Time on right */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-[4px]">
                    <div className="w-[25px] h-[25px] rounded-full bg-[#C1C1C1] flex-shrink-0 relative overflow-hidden">
                      <Image src={recipe.image} alt="" fill className="object-cover" sizes="25px" />
                    </div>
                    <span className="text-[11px] text-[#A9A9A9] truncate">By {recipe.creator}</span>
                  </div>
                </div>
              </div>

              {/* Time — bottom-right, under the image */}
              <div className="absolute bottom-[10px] right-[15px] flex items-center gap-[4px]">
                <Image src="/icons/timer.svg" alt="" width={17} height={17} />
                <span className="text-[11px] text-[#A9A9A9]">{recipe.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Sheet */}
      <FilterSheet
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={() => setIsFilterOpen(false)}
      />

      {/* Bottom Nav Bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50">
        <div className="relative">
          {/* Center plus button — elevated above the bar */}
          <div className="absolute left-1/2 -translate-x-1/2 -top-[24px] z-10">
            <button className="w-[48px] h-[48px] bg-[#129575] rounded-full flex items-center justify-center shadow-lg cursor-pointer">
              <svg width="21" height="21" viewBox="0 0 21 21" fill="none">
                <path d="M10.5 4.5V16.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <path d="M4.5 10.5H16.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Nav bar background */}
          <div className="bg-white rounded-t-[20px] shadow-[0_-4px_20px_rgba(0,0,0,0.06)] px-[20px] pt-[16px] pb-[34px]">
            <div className="grid grid-cols-5">
              {/* Home - active */}
              <button className="flex flex-col items-center gap-[4px] cursor-pointer justify-self-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M9.02 2.84L3.63 7.04C2.73 7.74 2 9.23 2 10.36V17.77C2 20.09 3.89 21.99 6.21 21.99H17.79C20.11 21.99 22 20.09 22 17.78V10.5C22 9.29 21.19 7.74 20.2 7.05L14.02 2.72C12.62 1.74 10.37 1.79 9.02 2.84Z" fill="#129575" stroke="#129575" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 17.99V14.99" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-[10px] text-[#129575] font-semibold">Home</span>
              </button>

              {/* Saved */}
              <Link href="/saved" className="flex flex-col items-center gap-[4px] justify-self-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12.89 5.88H5.11C3.4 5.88 2 7.28 2 8.99V20.35C2 21.8 3.04 22.42 4.31 21.71L8.24 19.52C8.66 19.29 9.34 19.29 9.75 19.52L13.68 21.71C14.96 22.42 15.99 21.8 15.99 20.35V8.99C16 7.28 14.6 5.88 12.89 5.88Z" stroke="#D9D9D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M16 8.99V20.35C16 21.8 14.96 22.42 13.69 21.71L9.76 19.52C9.34 19.29 8.66 19.29 8.24 19.52L4.31 21.71C3.04 22.42 2 21.8 2 20.35V8.99C2 7.28 3.4 5.88 5.11 5.88H12.89C14.6 5.88 16 7.28 16 8.99Z" stroke="#D9D9D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M22 5.11V16.47C22 17.92 20.96 18.54 19.69 17.83L16 15.77V8.99C16 7.28 14.6 5.88 12.89 5.88H8V5.11C8 3.4 9.4 2 11.11 2H18.89C20.6 2 22 3.4 22 5.11Z" stroke="#D9D9D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-[10px] text-[#B0B0B0]">Saved</span>
              </Link>

              {/* Spacer for center button */}
              <div />

              {/* Notification */}
              <button className="flex flex-col items-center gap-[4px] cursor-pointer justify-self-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12.02 2.91C8.71 2.91 6.02 5.6 6.02 8.91V11.8C6.02 12.41 5.76 13.34 5.45 13.86L4.3 15.77C3.59 16.95 4.08 18.26 5.38 18.7C9.69 20.14 14.34 20.14 18.65 18.7C19.86 18.3 20.39 16.87 19.73 15.77L18.58 13.86C18.28 13.34 18.02 12.41 18.02 11.8V8.91C18.02 5.61 15.32 2.91 12.02 2.91Z" stroke="#D9D9D9" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" />
                  <path d="M13.87 3.2C13.56 3.11 13.24 3.04 12.91 3C11.95 2.88 11.03 2.95 10.17 3.2C10.46 2.46 11.18 1.94 12.02 1.94C12.86 1.94 13.58 2.46 13.87 3.2Z" stroke="#D9D9D9" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M15.02 19.06C15.02 20.71 13.67 22.06 12.02 22.06C11.2 22.06 10.44 21.72 9.9 21.18C9.36 20.64 9.02 19.88 9.02 19.06" stroke="#D9D9D9" strokeWidth="1.5" strokeMiterlimit="10" />
                </svg>
                <span className="text-[10px] text-[#B0B0B0]">Notif</span>
              </button>

              {/* Profile */}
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
