"use client"
import React from 'react'
import Image from 'next/image'

interface SingleBannerProps {
    imageSrc: string;
    altText?: string;
}

export default function SingleBanner({ imageSrc, altText = "Promotional Banner" }: SingleBannerProps) {
    return (
        <div className="w-full max-w-7xl mx-auto my-4 sm:my-6 px-4 sm:px-6 lg:px-8">
            <div className="relative w-full h-32 sm:h-48 md:h-56 lg:h-64 rounded-xl sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                <Image 
                    src={imageSrc} 
                    alt={altText}
                    fill
                    priority
                    sizes="(max-width: 1280px) 100vw, 1216px"
                    className="object-cover"
                />
            </div>
        </div>
    )
}