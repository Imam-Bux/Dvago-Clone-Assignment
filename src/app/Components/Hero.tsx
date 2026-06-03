"use client"
import React, { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import { IMAGES } from '../Data/Data'

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % IMAGES.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + IMAGES.length) % IMAGES.length)
  }, [])

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(nextSlide, 4000)
  }, [nextSlide])

  const handleDotClick = (index: number) => {
    setCurrentIndex(index)
    resetTimer()
  }

  const handlePrevClick = () => {
    prevSlide()
    resetTimer()
  }

  const handleNextClick = () => {
    nextSlide()
    resetTimer()
  }

  useEffect(() => {
    timerRef.current = setInterval(nextSlide, 4000)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [nextSlide])

  return (
    <div className="w-full">
      <div className="w-full bg-[#e0e0e0] py-2 border-b border-gray-300 overflow-hidden relative select-none">
        <div className="flex whitespace-nowrap w-max animate-marquee hover:[animation-play-state:paused]">
          <p className="text-xs md:text-sm font-medium tracking-wide text-gray-800 mx-8 select-text">
            <span className="font-bold text-red-600 mr-1 select-none">Beware Of Fraud!:</span> 
            For our website use only <span className="underline font-semibold text-black">www.dvago.pk</span>. 
            For Calling & WhatsApp please use <span className="font-semibold text-black">021-11-11-38246</span>. 
            Do not trust unauthorized websites/apps claiming to be Dvago. Stay vigilant!
          </p>
          <p className="text-xs md:text-sm font-medium tracking-wide text-gray-800 mx-8 select-text">
            <span className="font-bold text-red-600 mr-1 select-none">Beware Of Fraud!:</span> 
            For our website use only <span className="underline font-semibold text-black">www.dvago.pk</span>. 
            For Calling & WhatsApp please use <span className="font-semibold text-black">021-11-11-38246</span>. 
            Do not trust unauthorized websites/apps claiming to be Dvago. Stay vigilant!
          </p>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto my-4 sm:my-6 px-4 sm:px-6 lg:px-8 select-none">
        <div id="default-carousel" className="relative w-full overflow-hidden rounded-2xl bg-gray-100 shadow-sm">
          
          <div className="relative h-36 sm:h-56 md:h-[400px] w-full">
            {IMAGES.map((src, index) => {
              const isVisible = currentIndex === index
              const isAdjacent = Math.abs(currentIndex - index) === 1 || (currentIndex === 0 && index === IMAGES.length - 1) || (currentIndex === IMAGES.length - 1 && index === 0)
              
              if (!isVisible && !isAdjacent) return null

              return (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    isVisible ? 'opacity-100 z-10' : 'opacity-0 z-0'
                  }`}
                >
                  <Image 
                    src={src} 
                    className="object-cover" 
                    alt={`Slide ${index + 1}`} 
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, 1280px"
                    priority={index === 0}
                  />
                </div>
              )
            })}
          </div>

          <div className="absolute z-20 flex -translate-x-1/2 bottom-3 sm:bottom-5 left-1/2 space-x-2 sm:space-x-3">
            {IMAGES.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleDotClick(index)}
                className={`h-2 sm:h-2.5 rounded-full border transition-all cursor-pointer ${
                  currentIndex === index ? 'bg-primary border-white scale-110 w-4 sm:w-5' : 'bg-gray-700/60 border-transparent hover:bg-primary'
                }`}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </div>

          <button 
            type="button" 
            onClick={handlePrevClick}
            className="absolute top-0 start-0 z-20 flex items-center justify-center h-full px-3 sm:px-4 cursor-pointer group focus:outline-none"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/15 group-hover:bg-primary text-white transition-colors">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="m15 19-7-7 7-7"/>
              </svg>
              <span className="sr-only">Previous</span>
            </span>
          </button>

          <button 
            type="button" 
            onClick={handleNextClick}
            className="absolute top-0 end-0 z-20 flex items-center justify-center h-full px-3 sm:px-4 cursor-pointer group focus:outline-none"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/15 group-hover:bg-primary text-white transition-colors">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="m9 5 7 7-7 7"/>
              </svg>
              <span className="sr-only">Next</span>
            </span>
          </button>

        </div>
      </div>
    </div>
  )
}