import React from 'react'
import Hero from './Components/Hero'
import Banner from './Components/Banner'
import ProductGrid from './Components/ProductGrid'
import SingleBanner from './Components/SingleBanner'
import CureByCondition from './Components/CureByCondition'
import BlogsSection from './Components/BlogsSection'
import Brands from './Components/Brands'
import About from './Components/About'
import Footer from './Components/Footer'
import { productCategories, topSellingItems, currentDealsItems, featuredProductsItems, cureConditionsData, blogsData } from './Data/Data'



export default function Home() {
  return (
    <main className=" bg-body">
      <Hero />
      <ProductGrid
        title="Shop By Category"
        products={productCategories}
        showDetails={true}
        showHeart={false}
      />
      <Banner
        topLeftImage="https://dvago-assets.s3.ap-southeast-1.amazonaws.com/Banners/Acidity%20%26%20Heartburn%20copy.jpg.jpeg"
        topRightImage="https://dvago-assets.s3.ap-southeast-1.amazonaws.com/Banners/Indigestion%20copy.jpg.jpeg"
        bottomImage="https://dvago-assets.s3.ap-southeast-1.amazonaws.com/Banners/category%20small%20web%20banner.jpg"
      />

      <ProductGrid
        title="Top Selling Items"
        products={topSellingItems}
        showDetails={true}
        showHeart={true}
      />
      <Banner
        topLeftImage="https://dvago-assets.s3.ap-southeast-1.amazonaws.com/Banners/Laxative%20%26%20Fiber%20Supplement%20copy.jpg.jpeg"
        topRightImage="https://dvago-assets.s3.ap-southeast-1.amazonaws.com/Banners/Acidity%20%26%20Heartburn%20copy.jpg.jpeg"
        bottomImage="https://dvago-assets.s3.ap-southeast-1.amazonaws.com/Banners/category%20small%20web%20banner.jpg"
      />
      <ProductGrid
        title="Deals"
        products={currentDealsItems}
        showDetails={true}
        showHeart={true}
      />

      <SingleBanner
        imageSrc="https://dvago-assets.s3.ap-southeast-1.amazonaws.com/Banners/App%20download%20%2B%20300%20rs%20promo%20small%20.jpeg"
        altText="Download App and Get 300 RS Promo"
      />
      <ProductGrid
        title="Featured Products"
        products={featuredProductsItems}
        showDetails={true}
        showHeart={true}
      />
      <CureByCondition
        title="Cure By Condition"
        conditions={cureConditionsData}
      />
      <BlogsSection
        title="Blogs"
        blogs={blogsData}
      />
      <Brands />
      <About />
      <Footer />
    </main>
  )
}