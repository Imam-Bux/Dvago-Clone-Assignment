"use client"
import React from 'react'
import Image from 'next/image'
import { brandsData } from '../Data/Data'

export default function Brands() {
  const continuousBrands = [...brandsData, ...brandsData]

  return (
    <div className="mx-auto my-6 w-full max-w-7xl px-4 select-none overflow-hidden sm:my-8 lg:my-10 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4 mb-4 sm:mb-6">
        <h2 className="text-xl font-bold text-primary sm:text-2xl md:text-3xl">
          Brands
        </h2>
        <button className="bg-primary text-white text-[10px] font-bold px-4 py-2 rounded-md transition-colors hover:bg-primary/90 sm:text-xs sm:px-5 tracking-wider whitespace-nowrap cursor-pointer">
          VIEW ALL
        </button>
      </div>
      
      <div className="relative w-full overflow-hidden bg-body border border-gray-100 rounded-2xl py-3 sm:py-4 shadow-sm">
        <div className="flex items-center w-max gap-6 sm:gap-8 animate-marquee">
          {continuousBrands.map((brand, index) => (
            <div 
              key={`${brand.id}-${index}`}
              className="flex items-center justify-center relative h-16 w-28 shrink-0 p-2 group transition-transform duration-200 hover:scale-105 sm:h-20 sm:w-36 md:h-24 md:w-44"
            >
              <Image
                src={brand.image}
                alt="Partner Brand"
                fill
                sizes="(max-width: 640px) 112px, (max-width: 768px) 144px, 176px"
                className="object-contain transition-all duration-300 filter grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}