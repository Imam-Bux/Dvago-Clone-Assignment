import React from 'react'
import Image from 'next/image'

interface BannerProps {
  topLeftImage: string
  topRightImage: string
  bottomImage: string
}

export default function Banner({ topLeftImage, topRightImage, bottomImage }: BannerProps) {
  return (
    <div className="flex flex-col mx-auto my-6 w-full max-w-[1240px] px-4 md:my-8 md:px-8  gap-4 md:gap-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        <div className="relative h-32 w-full overflow-hidden rounded-2xl bg-gray-100 sm:h-48 md:h-60">
          <Image 
            src={topLeftImage} 
            alt="Top Left Banner" 
            fill 
            sizes="(max-width: 768px) 100vw, 600px" 
            className="object-cover" 
            priority
          />
        </div>
        <div className="relative h-32 w-full overflow-hidden rounded-2xl bg-gray-100 sm:h-48 md:h-60">
          <Image 
            src={topRightImage} 
            alt="Top Right Banner" 
            fill 
            sizes="(max-width: 768px) 100vw, 600px" 
            className="object-cover" 
            priority
          />
        </div>
      </div>

      <div className="relative h-32 w-full overflow-hidden rounded-2xl bg-gray-100 sm:h-48 md:h-60">
        <Image 
          src={bottomImage} 
          alt="Bottom Banner" 
          fill 
          sizes="(max-width: 1240px) 100vw, 1240px" 
          className="object-cover" 
        />
      </div>
    </div>
  )
}