"use client";

import { useState } from "react";

const timeOptions = ["All", "Newest", "Oldest", "Popularity"];
const rateOptions = [5, 4, 3, 2, 1];
const categoryOptions = [
  "All", "Cereal", "Vegetables", "Dinner",
  "Chinese", "Local Dish", "Fruit", "BreakFast",
  "Spanish", "Chinese", "Lunch",
];

interface FilterSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: { time: string; rate: number | null; category: string }) => void;
}

export default function FilterSheet({ isOpen, onClose, onApply }: FilterSheetProps) {
  const [selectedTime, setSelectedTime] = useState("Newest");
  const [selectedRate, setSelectedRate] = useState<number | null>(4);
  const [selectedCategory, setSelectedCategory] = useState("Local Dish");

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Sheet */}
      <div
        className={`fixed bottom-0 left-1/2 -translate-x-1/2 max-w-[430px] w-full bg-white rounded-t-[20px] z-50 px-[30px] pt-[30px] pb-[40px] transition-transform duration-300 ${
          isOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <h2 className="text-[16px] font-semibold text-black text-center mb-[20px]">Filter Search</h2>

        {/* Time — 4 items fill row equally */}
        <h3 className="text-[14px] font-semibold text-black mb-[10px]">Time</h3>
        <div className="grid grid-cols-4 gap-[10px] mb-[20px]">
          {timeOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setSelectedTime(opt)}
              className={`py-[7px] rounded-[10px] text-[11px] cursor-pointer transition-colors text-center ${
                selectedTime === opt
                  ? "bg-[#129575] text-white"
                  : "bg-white text-[#71B1A1] border border-[#71B1A1]"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Rate — 5 items fill row equally */}
        <h3 className="text-[14px] font-semibold text-black mb-[10px]">Rate</h3>
        <div className="grid grid-cols-5 gap-[10px] mb-[20px]">
          {rateOptions.map((rate) => (
            <button
              key={rate}
              onClick={() => setSelectedRate(rate)}
              className={`py-[7px] rounded-[10px] text-[11px] cursor-pointer transition-colors flex items-center justify-center gap-[4px] ${
                selectedRate === rate
                  ? "bg-[#129575] text-white"
                  : "bg-white text-[#71B1A1] border border-[#71B1A1]"
              }`}
            >
              {rate}
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M6 1L7.545 4.13L11 4.635L8.5 7.07L9.09 10.515L6 8.885L2.91 10.515L3.5 7.07L1 4.635L4.455 4.13L6 1Z"
                  fill={selectedRate === rate ? "white" : "#71B1A1"}
                />
              </svg>
            </button>
          ))}
        </div>

        {/* Category — wraps naturally */}
        <h3 className="text-[14px] font-semibold text-black mb-[10px]">Category</h3>
        <div className="flex flex-wrap gap-[10px] mb-[25px]">
          {categoryOptions.map((cat, i) => (
            <button
              key={`${cat}-${i}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-[20px] py-[7px] rounded-[10px] text-[11px] cursor-pointer transition-colors ${
                selectedCategory === cat
                  ? "bg-[#129575] text-white"
                  : "bg-white text-[#71B1A1] border border-[#71B1A1]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Apply button */}
        <div className="flex justify-center">
          <button
            onClick={() => onApply({ time: selectedTime, rate: selectedRate, category: selectedCategory })}
            className="w-[174px] h-[37px] bg-[#129575] text-white rounded-[10px] text-[11px] font-semibold cursor-pointer"
          >
            Filter
          </button>
        </div>
      </div>
    </>
  );
}
