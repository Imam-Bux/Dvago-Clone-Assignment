"use client"
import React, { useState, useEffect } from 'react'
import Image from 'next/image'

interface ConditionItem {
    id: number;
    image: string;
    alt: string;
}

interface CureByConditionProps {
    title: string;
    conditions: ConditionItem[];
}

export default function CureByCondition({ title, conditions }: CureByConditionProps) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [visibleCards, setVisibleCards] = useState(6)

    useEffect(() => {
        const updateVisibleCards = () => {
            if (window.innerWidth < 640) {
                setVisibleCards(2) 
            } else if (window.innerWidth < 1024) {
                setVisibleCards(3) 
            } else {
                setVisibleCards(6) 
            }
        }
        
        updateVisibleCards()
        window.addEventListener('resize', updateVisibleCards)
        return () => window.removeEventListener('resize', updateVisibleCards)
    }, [])

    const itemsPerPage = 1
    const maxIndex = Math.max(0, conditions.length - visibleCards)

    const safeIndex = Math.min(currentIndex, maxIndex)

    const nextTrack = () => {
        setCurrentIndex((prev) => Math.min(prev + itemsPerPage, maxIndex))
    }

    const prevTrack = () => {
        setCurrentIndex((prev) => Math.max(prev - itemsPerPage, 0))
    }

    const getStepPercent = () => {
        if (visibleCards === 2) return 50       
        if (visibleCards === 3) return 33.333   
        return 16.666                           
    }

    return (
        <div className="w-full max-w-7xl mx-auto my-6 sm:my-8 px-4 sm:px-6 lg:px-8 select-none">
            <div className="flex flex-row items-center justify-between gap-4 mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 tracking-tight border-l-4 border-primary pl-3 truncate">
                    {title}
                </h2>

                <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                        onClick={prevTrack}
                        disabled={safeIndex === 0}
                        className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-200 ${safeIndex === 0 ? 'border-gray-200 bg-gray-50 text-gray-300 cursor-not-allowed' : 'border-gray-300 bg-white text-primary hover:bg-primary hover:text-white hover:border-primary cursor-pointer'}`}
                    >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button
                        onClick={nextTrack}
                        disabled={safeIndex >= maxIndex}
                        className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-200 ${safeIndex >= maxIndex ? 'border-gray-200 bg-gray-50 text-gray-300 cursor-not-allowed' : 'border-gray-300 bg-white text-primary hover:bg-primary hover:text-white hover:border-primary cursor-pointer'}`}
                    >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>

            <div className="relative w-full overflow-hidden py-2">
                <div
                    className="flex transition-transform duration-500 ease-out"
                    style={{ transform: `translateX(-${safeIndex * getStepPercent()}%)` }}
                >
                    {conditions.map((item) => (
                        <div
                            key={item.id}
                            className="w-1/2 min-w-[50%] sm:w-1/3 sm:min-w-[33.333%] lg:w-[16.666%] lg:min-w-[16.666%] relative px-1.5 flex-shrink-0 flex justify-center"
                        >
                            <div className="relative aspect-[216/278] w-[140px] h-[180px] sm:w-[160px] sm:h-[210px] lg:w-full lg:h-auto rounded-xl overflow-hidden cursor-pointer bg-[#f8fafc] p-3 sm:p-4 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300 flex items-center justify-center border border-transparent">
                                <Image
                                    src={item.image}
                                    alt={item.alt}
                                    fill
                                    sizes="(max-width: 640px) 140px, (max-width: 1024px) 160px, 180px"
                                    className="object-contain p-2 sm:p-4"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}