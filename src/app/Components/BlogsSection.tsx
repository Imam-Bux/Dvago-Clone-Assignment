"use client"
import React from 'react'
import Image from 'next/image'

interface BlogItem {
  id: number
  title: string
  image: string
}

interface BlogsSectionProps {
  title: string
  blogs: BlogItem[]
}

export default function BlogsSection({ title, blogs }: BlogsSectionProps) {
  return (
    <div className="mx-auto my-6 w-full max-w-7xl px-4 select-none sm:my-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
        <h2 className="text-xl font-bold text-primary sm:text-2xl md:text-3xl">
          {title}
        </h2>
        <button className="bg-primary text-white text-[10px] font-bold px-4 py-2 rounded-md transition-colors hover:opacity-90 sm:text-xs sm:px-5 tracking-wider whitespace-nowrap cursor-pointer">
          VIEW ALL
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {blogs.map((blog) => (
          <div 
            key={blog.id} 
            className="flex items-center gap-4 p-2 w-full rounded-xl transition-colors duration-200 group hover:bg-gray-50 cursor-pointer"
          >
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-gray-100 shadow-sm sm:h-24 sm:w-24 md:h-28 md:w-28 lg:h-32 lg:w-32">
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                sizes="(max-width: 640px) 80px, (max-width: 768px) 96px, (max-width: 1024px) 112px, 128px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-xs font-bold text-gray-800 line-clamp-3 leading-snug transition-colors group-hover:text-primary sm:text-sm md:text-base break-words">
                {blog.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}