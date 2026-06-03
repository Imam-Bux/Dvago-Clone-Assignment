"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { supabase } from './../supabase/supabase';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartPlus, faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { useAuthModal } from '../Context/AuthContext';
import { useCart } from '../Context/CartContext'; 
import { Product } from '../Data/Data';

export default function ProductPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { openAuthModal } = useAuthModal();
  const { addToCart, openCart } = useCart(); 

  const handleAddToCart = async (e: React.MouseEvent, product: Product) => { 
    e.preventDefault();
    e.stopPropagation();
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      openAuthModal();
    } else {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price || 0,
        image: product.ImgURL,
      });
      openCart(); 
    }
  };

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase.from('Products').select('*');
      if (error) console.error("Error fetching products:", error);
      else setProducts(data || []);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  if (loading) return <div className="p-10 text-center">Loading products...</div>;

  return (
    <div className="relative max-w-6xl mx-auto p-6">
      <Link href={"/"}>
        <button className='absolute top-0 left-0 text-black p-2'>
            <FontAwesomeIcon icon={faArrowLeft} className="w-5 h-5" />
        </button>
      </Link>
      
      <h1 className="text-3xl font-bold mb-8 mt-10">All Products</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-col border border-gray-200 p-4 rounded-2xl shadow-sm transition-all duration-300 hover:border-primary hover:shadow-lg bg-white"
          >
            <Link href={`/products/${product.id}`} className="flex-grow">
              <div className="relative h-40 w-full mb-4">
                <Image
                  src={product.ImgURL}
                  alt={product.name}
                  fill
                  className="object-contain"
                />
              </div>
              <h2 className="font-semibold text-lg line-clamp-2">{product.name}</h2>
              <p className="text-primary font-bold mt-2">Rs. {product.price}</p>
              <p className="text-sm text-gray-500 mb-4">Stock: {product.stock}</p>
            </Link>
            
            <button 
              onClick={(e) => handleAddToCart(e, product)} 
              className="w-full bg-primary text-white py-2 rounded-lg font-bold hover:opacity-90 transition flex items-center justify-center gap-2"
            >
              <FontAwesomeIcon icon={faCartPlus} />
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}