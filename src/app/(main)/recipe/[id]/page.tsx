"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { recipes } from "@/data/recipes";

export default function RecipeDetailPage() {
  const params = useParams();
  const recipe = recipes.find((r) => r.id === Number(params.id)) ?? recipes[0];
  const [activeTab, setActiveTab] = useState<"ingredient" | "procedure">("ingredient");

  return (
    <div className="relative max-w-[430px] mx-auto min-h-dvh bg-white pb-[40px] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-[30px] pt-[54px]">
        <Link href="/home" className="cursor-pointer">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
        </Link>
        <button className="cursor-pointer">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="5" r="1.5" fill="black" />
            <circle cx="12" cy="12" r="1.5" fill="black" />
            <circle cx="12" cy="19" r="1.5" fill="black" />
          </svg>
        </button>
      </div>

      {/* Hero card */}
      <div className="mx-[30px] mt-[15px] h-[150px] rounded-[10px] overflow-hidden relative">
        <Image src={recipe.image} alt={recipe.title} fill className="object-cover" sizes="(max-width: 430px) 100vw, 370px" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[48px] h-[48px] bg-white rounded-full flex items-center justify-center shadow-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#129575">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Rating badge */}
        <div className="absolute top-[10px] right-[10px] flex items-center gap-[4px] bg-[#FFE1B3] rounded-full px-[8px] py-[3px]">
          <Image src="/icons/star.svg" alt="" width={10} height={10} />
          <span className="text-[11px] text-black">{recipe.rating}</span>
        </div>

        {/* Time badge */}
        <div className="absolute top-[10px] left-[10px] flex items-center gap-[4px] bg-[#FFE1B3] rounded-full px-[8px] py-[3px]">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          <span className="text-[11px] text-black">{recipe.time}</span>
        </div>
      </div>

      {/* Title + Reviews */}
      <div className="flex items-start justify-between px-[30px] mt-[15px]">
        <h1 className="text-[14px] font-semibold text-black leading-tight max-w-[200px]">{recipe.title}</h1>
        <span className="text-[11px] text-[#A9A9A9]">(13k Reviews)</span>
      </div>

      {/* Creator row */}
      <div className="flex items-center justify-between px-[30px] mt-[15px]">
        <div className="flex items-center gap-[10px]">
          <div className="w-[40px] h-[40px] rounded-full bg-[#C1C1C1] overflow-hidden relative">
            <Image src={recipe.image} alt="" fill className="object-cover" sizes="40px" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-black">{recipe.creator}</p>
            {recipe.creatorLocation && (
              <div className="flex items-center gap-[4px]">
                <div className="w-[8px] h-[8px] rounded-full bg-[#129575]" />
                <span className="text-[8px] text-[#A9A9A9]">{recipe.creatorLocation}</span>
              </div>
            )}
          </div>
        </div>
        <button className="border border-[#129575] text-[#129575] rounded-[10px] px-[20px] py-[7px] text-[11px] font-semibold cursor-pointer">
          Follow
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-[10px] justify-center mt-[20px] px-[30px]">
        <button
          onClick={() => setActiveTab("ingredient")}
          className={`px-[30px] py-[7px] rounded-[10px] text-[11px] font-semibold cursor-pointer transition-colors ${
            activeTab === "ingredient"
              ? "bg-[#129575] text-white"
              : "bg-white text-[#71B1A1] border border-[#71B1A1]"
          }`}
        >
          Ingredient
        </button>
        <button
          onClick={() => setActiveTab("procedure")}
          className={`px-[30px] py-[7px] rounded-[10px] text-[11px] font-semibold cursor-pointer transition-colors ${
            activeTab === "procedure"
              ? "bg-[#129575] text-white"
              : "bg-white text-[#71B1A1] border border-[#71B1A1]"
          }`}
        >
          Procedure
        </button>
      </div>

      {/* Tab content */}
      {activeTab === "ingredient" ? (
        <div className="px-[30px] mt-[15px]">
          {/* Serve info */}
          <div className="flex items-center justify-between mb-[15px]">
            <div className="flex items-center gap-[5px]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A9A9A9" strokeWidth="1.5">
                <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
              </svg>
              <span className="text-[11px] text-[#A9A9A9]">1 serve</span>
            </div>
            <span className="text-[11px] text-[#A9A9A9]">{recipe.ingredients?.length ?? 0} items</span>
          </div>

          {/* Ingredient list */}
          <div className="flex flex-col gap-[10px]">
            {recipe.ingredients?.map((ing, i) => (
              <div key={i} className="flex items-center justify-between bg-[#F1F1F1] rounded-[12px] px-[15px] py-[12px]">
                <div className="flex items-center gap-[12px]">
                  <div className="w-[40px] h-[40px] rounded-full bg-white flex items-center justify-center">
                    <span className="text-[16px]">
                      {["🍅", "🥬", "🌮", "🍞", "🧅", "🧄"][i % 6]}
                    </span>
                  </div>
                  <span className="text-[14px] text-[#484848]">{ing.name}</span>
                </div>
                <span className="text-[14px] text-[#A9A9A9]">{ing.amount}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="px-[30px] mt-[15px]">
          {/* Steps info */}
          <div className="flex items-center justify-between mb-[15px]">
            <div className="flex items-center gap-[5px]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A9A9A9" strokeWidth="1.5">
                <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
              </svg>
              <span className="text-[11px] text-[#A9A9A9]">{recipe.steps?.length ?? 0} Steps</span>
            </div>
          </div>

          {/* Procedure list */}
          <div className="flex flex-col gap-[10px]">
            {recipe.steps?.map((step, i) => (
              <div key={i} className="bg-[#F1F1F1] rounded-[10px] p-[15px]">
                <h3 className="text-[11px] font-semibold text-[#484848] mb-[5px]">Step {i + 1}</h3>
                <p className="text-[11px] text-[#A9A9A9] leading-relaxed whitespace-pre-line">{step}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
