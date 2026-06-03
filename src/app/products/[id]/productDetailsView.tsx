"use client";
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartPlus, faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { useAuthModal } from '../../Context/AuthContext';
import { useCart } from '../../Context/CartContext';
import { supabase } from '../../supabase/supabase';
import Link from 'next/link';

interface Product {
  id: number;
  name: string;
  price?: number;
  ImgURL?: string;
  stock?: number;
}

export default function ProductDetailsView({ product }: { product: Product }) {
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const { openAuthModal } = useAuthModal();
  const { addToCart, openCart } = useCart();
  
  const productPrice = product.price ?? 0;
  const productImage = product.ImgURL ?? 'https://images.unsplash.com/photo-1523275335684-37898b6baf30';
  const productStock = product.stock ?? 10;

  const handleBasketCommit = async () => {
    if (productStock <= 0) return;
    setIsAdding(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        openAuthModal();
        return;
      }
      addToCart({ id: product.id, name: product.name, price: productPrice, image: productImage });
      openCart();
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div className="max-w-md w-full mx-auto bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-primary hover:shadow-lg shadow-primary">
      <div className="relative w-full h-[250px]">
        <Link href={"/products"}>
          <button className='absolute top-3 left-3 z-10 bg-white/90 p-1.5 rounded-full shadow-sm hover:bg-white transition'>
            <FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3 text-black" />
          </button>
        </Link>
        <img 
            className="w-full h-full object-contain bg-white" 
            src={productImage} 
            alt={product.name} 
        />
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 mb-1 leading-tight">
          {product.name}
        </h3>
        <p className="text-xs text-gray-400 font-medium mb-4">
          Stock available: {product.stock}
        </p>
        
        <div className="flex items-center justify-between border-t pt-4">
          <span className="font-bold text-xl text-primary">Rs. {productPrice.toFixed(2)}</span>
          <button 
            onClick={handleBasketCommit}
            disabled={isAdding || productStock <= 0} 
            className="bg-primary hover:bg-lime-700 text-white font-bold py-2 px-5 rounded-lg text-sm transition flex items-center gap-2 disabled:opacity-50"
          >
            <FontAwesomeIcon icon={faCartPlus} className="w-3 h-3" />
            {productStock <= 0 ? "Sold Out" : isAdding ? "Adding..." : 'Buy Now'}
          </button>
        </div>
      </div>
    </div>
  );
}