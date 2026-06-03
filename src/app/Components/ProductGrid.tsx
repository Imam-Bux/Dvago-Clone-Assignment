"use client"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartPlus } from '@fortawesome/free-solid-svg-icons';
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { useAuthModal } from '../Context/AuthContext';
import { useCart } from '../Context/CartContext';
import { supabase } from '../supabase/supabase';
import Link from 'next/link';

interface Product {
    id: number;
    name: string;
    stock?: number;
    price?: number;
    originalPrice?: number;
    ImgURL: string;
}

interface ProductGridProps {
    title: string;
    products: Product[];
    showDetails?: boolean;
    showHeart?: boolean;
}

export default function ProductGrid({
    title,
    products,
    showDetails = true,
    showHeart = true
}: ProductGridProps) {

    const [currentIndex, setCurrentIndex] = useState(0)
    const [favorites, setFavorites] = useState<number[]>([])
    const [visibleCards, setVisibleCards] = useState(5)
    const { openAuthModal } = useAuthModal();
    const { addToCart, openCart } = useCart();

    const validProducts = products.filter(product => product !== null && product !== undefined);

    const handleAddToCart = async (e: React.MouseEvent, product: Product) => {
        e.preventDefault();
        e.stopPropagation();

        if (product.price === undefined) {
            console.error("Cannot add product without a valid price to cart.");
            return;
        }

        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
            openAuthModal();
        } else {
            addToCart({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.ImgURL
            });
            openCart();
        }
    };

    useEffect(() => {
        const updateVisibleCards = () => {
            const width = window.innerWidth
            if (width >= 1280) setVisibleCards(5)
            else if (width >= 1024) setVisibleCards(4)
            else if (width >= 768) setVisibleCards(3)
            else if (width >= 640) setVisibleCards(2)
            else setVisibleCards(1)
        }
        updateVisibleCards()
        window.addEventListener('resize', updateVisibleCards)
        return () => window.removeEventListener('resize', updateVisibleCards)
    }, [])

    const itemsPerPage = 1
    const maxIndex = Math.max(0, validProducts.length - visibleCards)
    const safeIndex = Math.min(currentIndex, maxIndex)

    const nextTrack = () => {
        setCurrentIndex((prev) => Math.min(prev + itemsPerPage, maxIndex))
    }

    const prevTrack = () => {
        setCurrentIndex((prev) => Math.max(prev - itemsPerPage, 0))
    }

    const toggleFavorite = (e: React.MouseEvent, id: number) => {
        e.preventDefault();
        e.stopPropagation();
        setFavorites((prev) =>
            prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
        )
    }

    const visibleProducts = validProducts.slice(safeIndex, safeIndex + visibleCards)

    return (
        <div className=" w-full max-w-7xl mx-auto my-6 sm:my-10 px-4 lg:px-6 select-none">
            <div className="flex flex-row items-center justify-between mb-6 gap-2">
                <div className="flex items-center space-x-3 sm:space-x-4">
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 tracking-tight border-l-4 border-primary pl-3">
                        {title}
                    </h2>
                    <Link href="/products">
                        <button className="hidden sm:inline-block bg-primary/10 text-primary text-xs font-bold px-4 py-1.5 rounded-full hover:bg-primary hover:text-white transition-colors duration-200 cursor-pointer">
                            VIEW ALL
                        </button>
                    </Link>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                    <button onClick={prevTrack} disabled={safeIndex === 0} className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border transition-all duration-200 ${safeIndex === 0 ? 'border-gray-200 bg-gray-50 text-gray-300 cursor-not-allowed' : 'border-gray-300 bg-white text-primary hover:bg-primary hover:text-white hover:border-primary cursor-pointer'}`}>
                        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button onClick={nextTrack} disabled={safeIndex === maxIndex || validProducts.length <= visibleCards} className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border transition-all duration-200 ${safeIndex === maxIndex || validProducts.length <= visibleCards ? 'border-gray-200 bg-gray-50 text-gray-300 cursor-not-allowed' : 'border-gray-300 bg-white text-primary hover:bg-primary hover:text-white hover:border-primary cursor-pointer'}`}>
                        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>

            <div className="w-full py-4 overflow-hidden">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5 md:gap-6 ease-out transition-opacity duration-300">
                    {visibleProducts.map((product) => (
                        <Link
                            href={product.price !== undefined ? `/products/${product.id}` : '#'}
                            key={product.id}
                            className={`w-full bg-white rounded-2xl border border-primary p-4 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group border-b-primary hover:border-b-4 ${product.price === undefined ? 'pointer-events-none' : 'cursor-pointer'}`}
                        >
                            {showHeart && showDetails && (
                                <div className="absolute top-4 right-4 z-10">
                                    <button onClick={(e) => toggleFavorite(e, product.id)} className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center border border-gray-100 hover:scale-110 active:scale-95 transition-transform duration-200 cursor-pointer">
                                        <svg className={`w-4 h-4 transition-colors duration-200 ${favorites.includes(product.id) ? 'fill-red-500 stroke-red-500' : 'stroke-gray-400 fill-none'}`} viewBox="0 0 24 24" strokeWidth="2">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                                        </svg>
                                    </button>
                                </div>
                            )}

                            <div className="w-full flex flex-col items-center">
                                <div className="relative w-full h-40 bg-white rounded-xl overflow-hidden mb-4 flex items-center justify-center p-2">
                                    <Image src={product.ImgURL} alt={product.name || "Product"} fill sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 250px" className="object-contain p-1 group-hover:scale-105 transition-transform duration-300" />
                                </div>

                                {showDetails && (
                                    <div className="w-full">
                                        {product.price && (
                                            <span className="text-[10px] sm:text-[11px] font-bold tracking-wider text-primary uppercase bg-primary/5 px-2 py-0.5 rounded-sm inline-block mb-1.5">
                                                Medicine
                                            </span>
                                        )}
                                        <h3 className="text-xs sm:text-sm font-semibold text-gray-800 line-clamp-2 h-9 sm:h-10 leading-tight mb-1 group-hover:text-primary transition-colors duration-200">
                                            {product.name}
                                        </h3>
                                        {product.stock && (
                                            <p className="text-sm font-medium text-gray-700 mb-3 line-clamp-1">
                                                <span>Stock: </span>
                                                {product.stock}
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>

                            {showDetails && product.price && (
                                <div className="mt-auto pt-2 w-full">
                                    <div className="flex items-baseline space-x-1.5 mb-4 h-6">
                                        <span className="text-xs font-medium text-gray-500">Rs.</span>
                                        <span className="text-sm sm:text-base xl:text-lg font-bold text-gray-900">
                                            {product.price.toFixed(2)}
                                        </span>
                                        {product.originalPrice && (
                                            <span className="text-xs text-gray-400 line-through ml-1.5">
                                                Rs. {product.originalPrice.toFixed(2)}
                                            </span>
                                        )}
                                    </div>

                                    <button onClick={(e) => handleAddToCart(e, product)} className="w-full py-2.5 bg-white border border-primary text-primary text-xs font-bold rounded-xl hover:bg-primary hover:text-white transition-all duration-200 shadow-sm  cursor-pointer flex items-center justify-center space-x-2 relative z-10">
                                        <FontAwesomeIcon icon={faCartPlus} className="w-4 h-4 shrink-0" />
                                        <span>ADD TO CART</span>
                                    </button>
                                </div>
                            )}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}
