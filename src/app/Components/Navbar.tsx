"use client"
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot, faMagnifyingGlass, faAngleRight, faQrcode, faPrescription, faUser, faCartPlus } from '@fortawesome/free-solid-svg-icons'
import { supabase } from '../supabase/supabase'
import { useAuthModal } from '../Context/AuthContext'
import { useCart } from '../Context/CartContext'

const HydrationFixedBadge = dynamic(
  () => Promise.resolve(function Badge() {
    const { cartItems } = useCart()
    const totalCartQty = cartItems.reduce((acc, item) => acc + item.quantity, 0)

    if (totalCartQty <= 0) return null
    return (
      <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white font-extrabold text-[10px] h-5 w-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
        {totalCartQty}
      </span>
    )
  }),
  { ssr: false }
)

export default function Navbar() {
  const words = ["medicines", "Health products", "Vitamins", "Supplements", "Personal care"]
  const [index, setIndex] = useState(0)
  const [inputValue, setInputValue] = useState("")

  const { openAuthModal } = useAuthModal()
  const { openCart } = useCart()

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [words.length])

  const handleCartClick = async () => {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      openAuthModal()
    } else {
      openCart()
    }
  }

  const renderAnimatedPlaceholder = (isMobile = false) => {
    if (inputValue !== "") return null
    
    return (
      <div className={`absolute left-9 top-0 h-full flex items-center pointer-events-none text-gray-400 font-medium select-none z-0 ${isMobile ? 'text-xs' : 'text-xs md:text-sm'}`}>
        <span className="whitespace-nowrap">search for &nbsp;</span>
        <div className={`relative inline-block overflow-hidden ${isMobile ? 'h-5 w-24' : 'h-6 w-24 md:w-28'}`}>
          {words.map((word, wIdx) => {
            let positionClassName = "translate-y-full opacity-0"
            if (wIdx === index) {
              positionClassName = "translate-y-0 opacity-100"
            } else if (wIdx === (index - 1 + words.length) % words.length) {
              positionClassName = "-translate-y-full opacity-0"
            }
            return (
              <span 
                key={word} 
                className={`absolute left-0 top-0 transition-all ease-in-out text-primary duration-500 font-semibold ${positionClassName}`}
              >
                &quot;{word}&quot;
              </span>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <nav className="sticky top-0 z-50 w-full bg-white shadow-sm border-b border-gray-100 select-none mb-7">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        
        <div className="flex items-center gap-4 lg:gap-6 flex-1 min-w-0">
          <div className="relative w-24 h-10 sm:w-28 sm:h-12 md:w-32 md:h-14 flex-shrink-0">
            <Image
              src="https://www.dvago.pk/assets/dvago-logo.svg"
              alt="Logo"
              fill
              className="object-contain object-left"
              priority
            />
          </div>

          <div className="hidden sm:flex items-center border-gray-300 border rounded-xl px-3 h-10 flex-1 max-w-md bg-white relative overflow-hidden shadow-sm focus-within:border-primary transition-colors">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="text-gray-400 text-sm w-4 h-4 mr-2 shrink-0 z-10" />
            {renderAnimatedPlaceholder(false)}
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full h-full bg-transparent outline-none border-0 text-xs md:text-sm text-gray-700 z-10 relative"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 lg:gap-3 flex-shrink-0">
          <button className="hidden lg:flex items-center justify-between px-3 h-10 w-48 xl:w-56 rounded-xl border border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-all cursor-pointer">
            <FontAwesomeIcon icon={faLocationDot} className="text-primary h-3.5 w-3.5 flex-shrink-0" />
            <span className="text-black text-xs xl:text-sm font-medium mx-2 truncate">No address selected</span>
            <FontAwesomeIcon icon={faAngleRight} className="text-primary text-base w-3.5 h-3.5 flex-shrink-0" />
          </button>

          <button className="hidden md:flex items-center justify-center bg-primary text-white text-xs xl:text-sm font-semibold px-4 h-10 gap-2 rounded-xl hover:bg-primary/95 shadow-sm active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap">
            <FontAwesomeIcon icon={faQrcode} className="w-3.5 h-3.5" />
            Download the app
          </button>

          <button className="hidden md:flex items-center justify-center bg-primary text-white text-xs xl:text-sm font-semibold px-4 h-10 gap-2 rounded-xl hover:bg-primary/95 shadow-sm active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap">
            <FontAwesomeIcon icon={faPrescription} className="w-3.5 h-3.5" />
            Instant Order
          </button>

          <button 
            onClick={handleCartClick} 
            className="relative flex items-center justify-center bg-primary text-white text-xs xl:text-sm font-semibold px-3 sm:px-4 h-10 gap-2 rounded-xl hover:bg-primary/95 shadow-sm active:scale-[0.98] transition-all cursor-pointer"
          >
            <FontAwesomeIcon icon={faUser} className="w-3.5 h-3.5" />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 136 120"
              className="w-3.5 h-3.5 fill-current text-white"
            >
              <path d="M124.831 4.84771C113.481 -3.39229 97.6006 -0.882292 89.3506 10.4677L67.6607 40.3277L45.9707 10.4677C37.7207 -0.882292 21.8207 -3.40229 10.4807 4.84771C-0.869349 13.0877 -3.38935 28.9777 4.86065 40.3277L59.3107 115.288C63.5907 121.168 71.7307 121.168 76.0107 115.288L130.461 40.3277C138.711 28.9777 136.201 13.0877 124.841 4.84771M114.801 29.9377L67.6607 94.8277L20.5207 29.9377C18.2907 26.8677 18.9707 22.5677 22.0407 20.3377C25.1107 18.1077 29.4107 18.7877 31.6407 21.8577L67.6607 71.4277L103.671 21.8577C105.901 18.7877 110.201 18.0977 113.271 20.3377C116.341 22.5677 117.021 26.8677 114.791 29.9377" />
            </svg>
            <FontAwesomeIcon icon={faCartPlus} className="w-3.5 h-3.5" />
            <HydrationFixedBadge />
          </button>
        </div>
      </div>

      <div className="block sm:hidden px-4 pb-3">
        <div className="flex items-center border-gray-300 border rounded-xl px-3 h-10 w-full bg-white relative overflow-hidden shadow-xs">
          <FontAwesomeIcon icon={faMagnifyingGlass} className="text-gray-400 text-xs w-3.5 h-3.5 mr-2 shrink-0 z-10" />
          {renderAnimatedPlaceholder(true)}
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full h-full bg-transparent outline-none border-0 text-xs text-gray-700 z-10 relative"
          />
        </div>
      </div>
    </nav>
  )
}