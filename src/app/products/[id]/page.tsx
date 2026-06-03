import React from 'react';
import { notFound } from 'next/navigation';
import ProductDetailsView from './productDetailsView';
import { supabase } from '../../supabase/supabase'; 
import { topSellingItems, currentDealsItems, featuredProductsItems } from '@/app/Data/Data';

interface PageProps {
  params: Promise<{ id: string }>;
}

export const revalidate = 0;

export default async function ProductDetailsPage({ params }: PageProps) {
  const resolvedParams = await params;
  const productId = parseInt(resolvedParams.id, 10);

  if (isNaN(productId)) notFound();

  let foundItem = null;

  const { data: supabaseProduct, error } = await supabase
    .from('Products')
    .select('*')
    .eq('id', productId)
    .single();

  if (!error && supabaseProduct) {
    foundItem = supabaseProduct;
  } else {
    const allLocalItems = [
      ...topSellingItems,
      ...currentDealsItems,
      ...featuredProductsItems
    ];
    foundItem = allLocalItems.find(item => item.id === productId);
  }

  if (!foundItem) {
    notFound();
  }

  const product = {
    id: foundItem.id,
    name: foundItem.name,
    price: foundItem.price,
    stock: foundItem.stock,
    ImgURL: foundItem.ImgURL || foundItem.image 
  };

  return (
    <main className="bg-white">
      <ProductDetailsView product={product} />
    </main>
  );
}