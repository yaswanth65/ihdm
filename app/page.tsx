"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Search, ShoppingBag, ChevronLeft, ChevronRight, Star } from "lucide-react";

/* ============================================
   NAVBAR - Fixed Apple-style Navigation
   ============================================ */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#fbfbfd]/95 backdrop-blur-xl shadow-[0_1px_0_rgba(0,0,0,0.1)]" : "bg-[#fbfbfd]"}`}>
      <div className="max-w-[1024px] mx-auto h-[44px] flex justify-between items-center px-[22px]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-[3px]">
          <span className="font-semibold text-[18px] tracking-[-0.02em] text-[#1d1d1f]">IHDM</span>
          <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] ml-[1px]" fill="#1d1d1f">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.21-1.96 1.07-3.11-1.05.05-2.31.72-3.06 1.61-.65.77-1.22 2-1.06 3.16 1.17.09 2.37-.81 3.05-1.66z"/>
          </svg>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-[28px]">
          {["Store", "Mac", "iPad", "iPhone", "Watch", "AirPods", "Accessories", "Support"].map((item) => (
            <Link 
              key={item} 
              href="#" 
              className="text-[12px] font-normal text-[#1d1d1f]/80 hover:text-[#1d1d1f] transition-colors duration-200"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div className="flex items-center gap-[18px]">
          <Search size={14} strokeWidth={1.8} className="cursor-pointer text-[#1d1d1f]/70 hover:text-[#1d1d1f] transition-colors" />
          <ShoppingBag size={14} strokeWidth={1.8} className="cursor-pointer text-[#1d1d1f]/70 hover:text-[#1d1d1f] transition-colors" />
        </div>
      </div>
    </nav>
  );
};

/* ============================================
   SECTION 1: Main Hero - iPhone Multi-device
   ============================================ */
const MainHero = () => {
  return (
    <section className="w-full pt-[44px] min-h-[620px] relative overflow-hidden bg-gradient-to-b from-[#f8f8fa] via-[#f4f4f6] to-[#e8e8ec]">
      {/* iPhone devices row */}
      <div className="absolute top-[30px] left-1/2 -translate-x-1/2 flex items-end justify-center gap-[8px] z-10">
        {/* iPhone Cases - Different colors */}
        <div className="w-[100px] h-[200px] relative hidden sm:block">
          <img 
            src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-pink?wid=400&hei=800&fmt=png-alpha&.v=1692923780079"
            alt="iPhone Pink"
            className="w-full h-full object-contain drop-shadow-xl"
          />
        </div>
        <div className="w-[120px] h-[240px] relative">
          <img 
            src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-yellow?wid=400&hei=800&fmt=png-alpha&.v=1692923779823"
            alt="iPhone Yellow"
            className="w-full h-full object-contain drop-shadow-xl"
          />
        </div>
        <div className="w-[150px] h-[300px] relative -mb-[10px]">
          <img 
            src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-1inch-naturaltitanium?wid=400&hei=800&fmt=png-alpha&.v=1692845702708"
            alt="iPhone Pro"
            className="w-full h-full object-contain drop-shadow-2xl"
          />
        </div>
        <div className="w-[120px] h-[240px] relative">
          <img 
            src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-blue?wid=400&hei=800&fmt=png-alpha&.v=1692923777972"
            alt="iPhone Blue"
            className="w-full h-full object-contain drop-shadow-xl"
          />
        </div>
        <div className="w-[100px] h-[200px] relative hidden sm:block">
          <img 
            src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-1inch-blacktitanium?wid=400&hei=800&fmt=png-alpha&.v=1692845696561"
            alt="iPhone Black"
            className="w-full h-full object-contain drop-shadow-xl"
          />
        </div>
      </div>

      {/* Text Content - Centered below phones */}
      <div className="absolute bottom-[60px] left-0 right-0 text-center px-6 z-20">
        <h1 className="text-[48px] md:text-[64px] font-semibold text-[#1d1d1f] tracking-[-0.015em] leading-[1.05] mb-1">
          Revive the Magic.
        </h1>
        <h1 className="text-[48px] md:text-[64px] font-semibold text-[#1d1d1f] tracking-[-0.015em] leading-[1.05] mb-4">
          Rediscover the Power.
        </h1>
        <p className="text-[17px] md:text-[21px] font-normal text-[#6e6e73] max-w-[680px] mx-auto mb-6 leading-[1.4]">
          Pre-owned Apple devices, handpicked for brilliance. It&apos;s like new, but with a story. Experience the iHDM difference.
        </p>
        <div className="flex gap-4 justify-center">
          <button className="bg-[#0071e3] text-white text-[17px] font-normal rounded-full px-[26px] py-[12px] hover:bg-[#0077ed] transition-all duration-200 shadow-sm">
            Learn more
          </button>
          <button className="bg-transparent text-[#0071e3] text-[17px] font-normal rounded-full px-[26px] py-[12px] border-[1.5px] border-[#0071e3] hover:bg-[#0071e3] hover:text-white transition-all duration-200">
            Buy
          </button>
        </div>
      </div>
    </section>
  );
};

/* ============================================
   SECTION 2: MacBook Pro Hero with Overlay
   ============================================ */
const MacBookProHero = () => {
  return (
    <section className="w-full bg-black py-0 relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background MacBook Image */}
      <div className="absolute inset-0 flex items-center justify-center">
        <img 
          src="https://www.apple.com/v/macbook-pro/am/images/overview/hero/hero_intro_endframe__e6khcva4hkeq_large.jpg"
          alt="MacBook Pro Background"
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>
      
      {/* Content Overlay */}
      <div className="relative z-10 text-center px-6 py-[100px]">
        <h2 className="text-[52px] md:text-[72px] font-semibold text-white tracking-[-0.02em] leading-[1.05] mb-4 drop-shadow-lg">
          MacBook Pro
        </h2>
        <p className="text-[19px] md:text-[24px] font-normal text-white/85 max-w-[680px] mx-auto mb-8 leading-[1.35]">
          A turbocharged workhorse. Every time you open the lid, you&apos;re ready to push limits. The M3 chip doesn&apos;t just process—it anticipates.
        </p>
        <div className="flex gap-4 justify-center">
          <button className="bg-[#0071e3] text-white text-[17px] font-normal rounded-full px-[26px] py-[12px] hover:bg-[#0077ed] transition-all duration-200">
            Learn more
          </button>
          <button className="bg-transparent text-white text-[17px] font-normal rounded-full px-[26px] py-[12px] border border-white/50 hover:bg-white/15 transition-all duration-200">
            Buy
          </button>
        </div>
      </div>
    </section>
  );
};

/* ============================================
   Product Card Component - Enhanced
   ============================================ */
const ProductCard = ({ 
  image, 
  title, 
  subtitle, 
  price, 
  isNew = false, 
  showRating = false,
  rating = 4.5,
  reviewCount = 0,
  colors = [],
  cardType = "standard"
}: { 
  image: string; 
  title: string; 
  subtitle?: string; 
  price?: string; 
  isNew?: boolean;
  showRating?: boolean;
  rating?: number;
  reviewCount?: number;
  colors?: string[];
  cardType?: "standard" | "lifestyle" | "compact";
}) => {
  // Lifestyle card - full image without text
  if (cardType === "lifestyle") {
    return (
      <div className="w-[380px] h-[480px] rounded-[20px] overflow-hidden flex-shrink-0 bg-white cursor-pointer hover:scale-[1.015] transition-transform duration-300">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
    );
  }

  // Compact card
  if (cardType === "compact") {
    return (
      <div className="w-[200px] h-[300px] rounded-[18px] overflow-hidden flex-shrink-0 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex flex-col cursor-pointer hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-all duration-300">
        <div className="flex-1 flex items-center justify-center p-4 bg-[#fafafa]">
          <img src={image} alt={title} className="max-w-full max-h-[140px] object-contain" />
        </div>
        <div className="p-4">
          <h3 className="text-[15px] font-semibold text-[#1d1d1f] mb-1">{title}</h3>
          {price && <p className="text-[13px] font-normal text-[#6e6e73]">{price}</p>}
        </div>
      </div>
    );
  }
  
  // Standard product card
  return (
    <div className="w-[280px] h-[480px] rounded-[20px] overflow-hidden flex-shrink-0 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex flex-col cursor-pointer hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-all duration-300">
      {/* Image Container */}
      <div className="flex-1 flex items-center justify-center p-6 bg-[#fafafa] min-h-[260px]">
        <img src={image} alt={title} className="max-w-full max-h-[220px] object-contain" />
      </div>
      
      {/* Color Options */}
      {colors.length > 0 && (
        <div className="flex justify-center gap-[6px] py-3 bg-white">
          {colors.map((color, i) => (
            <div 
              key={i} 
              className="w-[12px] h-[12px] rounded-full border border-gray-200/60" 
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      )}
      
      {/* Content */}
      <div className="px-5 pb-5 pt-2 bg-white">
        {isNew && <span className="text-[12px] font-normal text-[#bf4800] block mb-[6px]">New</span>}
        <h3 className="text-[17px] font-semibold text-[#1d1d1f] mb-[4px] leading-[1.23]">{title}</h3>
        {subtitle && <p className="text-[14px] font-normal text-[#6e6e73] leading-[1.28]">{subtitle}</p>}
        {price && <p className="text-[14px] font-normal text-[#6e6e73] mt-[6px]">{price}</p>}
        
        {/* Star Rating */}
        {showRating && (
          <div className="flex items-center gap-[4px] mt-2">
            <div className="flex items-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={12}
                  className={star <= Math.floor(rating) ? "fill-[#f5c518] text-[#f5c518]" : star - 0.5 <= rating ? "fill-[#f5c518]/50 text-[#f5c518]" : "fill-none text-[#d2d2d7]"}
                />
              ))}
            </div>
            {reviewCount > 0 && (
              <span className="text-[12px] text-[#6e6e73]">({reviewCount})</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================
   SECTION 3: Shop iPhone - Product Grid
   ============================================ */
const ShopIPhoneSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -320 : 320;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="bg-white py-[70px] overflow-hidden">
      {/* Section Header */}
      <div className="max-w-[1024px] mx-auto px-[22px] mb-8">
        <p className="text-[17px] font-normal text-[#6e6e73] mb-[6px]">Shop iPhone</p>
        <div className="flex justify-between items-end">
          <h2 className="text-[40px] md:text-[48px] font-semibold text-[#1d1d1f] leading-[1.08] tracking-[-0.015em]">
            Designed to be loved.
          </h2>
          {/* Navigation Arrows */}
          <div className="hidden md:flex gap-2">
            <button 
              onClick={() => scroll("left")}
              className="w-[36px] h-[36px] rounded-full bg-[#f5f5f7] flex items-center justify-center hover:bg-[#e8e8ed] transition-colors"
            >
              <ChevronLeft size={20} className="text-[#1d1d1f]" />
            </button>
            <button 
              onClick={() => scroll("right")}
              className="w-[36px] h-[36px] rounded-full bg-[#f5f5f7] flex items-center justify-center hover:bg-[#e8e8ed] transition-colors"
            >
              <ChevronRight size={20} className="text-[#1d1d1f]" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Product Carousel */}
      <div 
        ref={scrollRef}
        className="flex gap-[16px] px-[22px] overflow-x-auto no-scrollbar pb-4 scroll-smooth"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {/* Lifestyle Image Card */}
        <ProductCard 
          image="https://images.unsplash.com/photo-1512054502232-10a0a035d672?auto=format&fit=crop&q=80&w=800&h=1000"
          title="Lifestyle"
          cardType="lifestyle"
        />
        
        {/* Product Cards */}
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-1inch-naturaltitanium?wid=400&hei=460&fmt=png-alpha&.v=1692845702708"
          title="iPhone 17 Pro"
          subtitle="All out. Pro."
          price="From ₹ 134,900"
          isNew={true}
          showRating={true}
          rating={4.5}
          reviewCount={892}
          colors={["#C4B6A6", "#4A4845", "#F5F5F0", "#3B3B3D"]}
        />
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-pink?wid=400&hei=460&fmt=png-alpha&.v=1692923780079"
          title="iPhone 17"
          subtitle="Awe Dropping."
          price="From ₹ 99,900"
          isNew={true}
          showRating={true}
          rating={4.8}
          reviewCount={1247}
          colors={["#F4D4E4", "#F0F2E8", "#D4E4F4", "#F4E8D4", "#2E3436"]}
        />
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-blue?wid=400&hei=460&fmt=png-alpha&.v=1692923777972"
          title="iPhone Air"
          subtitle="The future feels like."
          price="From ₹ 69,900"
          isNew={true}
          showRating={true}
          rating={4.6}
          reviewCount={534}
          colors={["#D4E8F4", "#F5F5F0", "#F4E4D4", "#E8E4F4"]}
        />
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-card-40-iphone15pro-202309?wid=400&hei=460&fmt=png-alpha&.v=1693086369838"
          title="iPhone SE"
          subtitle="Love the power. Love the price."
          price="From ₹ 49,900"
          showRating={true}
          rating={4.3}
          reviewCount={2341}
          colors={["#F5F5F0", "#3B3B3D", "#BF4E4E"]}
        />
      </div>
    </section>
  );
};

/* ============================================
   SECTION 4: Power Section - Mac Products
   ============================================ */
const DiscoverMacSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -320 : 320;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="bg-[#f5f5f7] py-[70px] overflow-hidden">
      {/* Section Header */}
      <div className="max-w-[1024px] mx-auto px-[22px] mb-8">
        <p className="text-[17px] font-normal text-[#6e6e73] mb-[6px]">Discover Mac</p>
        <div className="flex justify-between items-end">
          <h2 className="text-[40px] md:text-[48px] font-semibold text-[#1d1d1f] leading-[1.08] tracking-[-0.015em]">
            Power without limits.
          </h2>
          <div className="hidden md:flex gap-2">
            <button 
              onClick={() => scroll("left")}
              className="w-[36px] h-[36px] rounded-full bg-white flex items-center justify-center hover:bg-[#e8e8ed] transition-colors"
            >
              <ChevronLeft size={20} className="text-[#1d1d1f]" />
            </button>
            <button 
              onClick={() => scroll("right")}
              className="w-[36px] h-[36px] rounded-full bg-white flex items-center justify-center hover:bg-[#e8e8ed] transition-colors"
            >
              <ChevronRight size={20} className="text-[#1d1d1f]" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Product Carousel */}
      <div 
        ref={scrollRef}
        className="flex gap-[16px] px-[22px] overflow-x-auto no-scrollbar pb-4 scroll-smooth"
      >
        {/* Lifestyle Image Card */}
        <ProductCard 
          image="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800&h=1000"
          title="Mac Lifestyle"
          cardType="lifestyle"
        />
        
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mac-studio-select-202306?wid=400&hei=400&fmt=png-alpha&.v=1684345161143"
          title="Mac Studio"
          subtitle="More power to you."
          price="From ₹ 429,900"
          isNew={true}
          showRating={true}
          rating={4.9}
          reviewCount={312}
        />
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=400&hei=400&fmt=png-alpha&.v=1697311054290"
          title="MacBook Pro M5"
          subtitle="Supercharged by M5."
          price="From ₹ 159,900"
          isNew={true}
          showRating={true}
          rating={4.8}
          reviewCount={567}
        />
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba15-midnight-select-202306?wid=400&hei=400&fmt=png-alpha&.v=1684518479412"
          title="MacBook Air"
          subtitle="Built for Apple Intelligence."
          price="From ₹ 99,900"
          isNew={true}
          showRating={true}
          rating={4.7}
          reviewCount={1893}
        />
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/imac-24-blue-selection-702345?wid=400&hei=400&fmt=png-alpha&.v=1617478965000"
          title="iMac"
          subtitle="Colour your desk."
          price="From ₹ 134,900"
          showRating={true}
          rating={4.6}
          reviewCount={892}
        />
      </div>
    </section>
  );
};

/* ============================================
   SECTION 5: Apple Watch - Cinematic Display
   ============================================ */
const AppleWatchSection = () => {
  return (
    <section className="relative w-full bg-black min-h-[700px] flex flex-col items-center justify-start overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://www.apple.com/v/apple-watch-series-10/d/images/overview/design/design_thin__dgd42cqb5dw2_large.jpg"
          alt="Apple Watch Background"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-6 pt-[80px]">
        {/* Apple Watch Logo */}
        <div className="flex items-center justify-center gap-2 mb-1">
          <svg viewBox="0 0 24 24" className="w-[40px] h-[40px]" fill="white">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.21-1.96 1.07-3.11-1.05.05-2.31.72-3.06 1.61-.65.77-1.22 2-1.06 3.16 1.17.09 2.37-.81 3.05-1.66z"/>
          </svg>
          <span className="text-[40px] md:text-[48px] font-semibold text-white tracking-[0.007em]">WATCH</span>
        </div>
        
        <p className="text-[15px] md:text-[17px] font-semibold tracking-[0.06em] text-[#bf4800] mb-5 uppercase">SERIES 10</p>
        
        <p className="max-w-[580px] mx-auto text-[15px] md:text-[17px] font-normal text-white/85 leading-[1.5] mb-7">
          The thinnest, most advanced display we&apos;ve ever created, yet it feels weightless on your wrist. It watches over your health. Connects you to your world. A tiny device. A massive leap forward.
        </p>
        
        <div className="flex gap-4 justify-center mb-8">
          <button className="text-[15px] md:text-[17px] font-normal text-white rounded-full px-[22px] py-[10px] border border-white/50 hover:bg-white/10 transition-all duration-200">
            Learn more
          </button>
          <button className="text-[15px] md:text-[17px] font-normal text-white rounded-full px-[22px] py-[10px] border border-white/50 hover:bg-white/10 transition-all duration-200">
            Buy Now
          </button>
        </div>
      </div>
      
      {/* Watch Image - Bottom */}
      <div className="relative z-10 mt-auto">
        <img 
          src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/watch-s10-digitalmat-gallery-1-202409?wid=728&hei=666&fmt=png-alpha&.v=1724956069498"
          alt="Apple Watch Series 10"
          className="w-[350px] md:w-[450px] h-auto object-contain"
        />
      </div>
    </section>
  );
};

/* ============================================
   SECTION 6: AirPods - Dark Cinematic Theme
   ============================================ */
const AirPodsSection = () => {
  return (
    <section className="w-full bg-gradient-to-b from-[#1d1d1f] to-[#2a2a2c] py-[80px] md:py-[100px]">
      <div className="max-w-[1200px] mx-auto px-[22px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {/* Left - Large AirPods Hero Image */}
          <div className="rounded-[22px] overflow-hidden relative h-[480px] md:h-[520px] bg-gradient-to-br from-[#3a3a3c] to-[#1d1d1f]">
            <img 
              src="https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&q=80&w=1000" 
              alt="AirPods lifestyle"
              className="w-full h-full object-cover opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <h2 className="text-[40px] md:text-[48px] font-semibold mb-2 leading-[1.08]">AirPods 4</h2>
              <p className="text-[15px] md:text-[17px] font-normal text-white/75 mb-5 max-w-[340px]">
                Iconic sound. Now with Active Noise Cancellation.
              </p>
              <div className="flex gap-3">
                <button className="bg-white text-black text-[14px] md:text-[15px] font-medium rounded-full px-[18px] py-[9px] hover:bg-gray-100 transition-all">
                  Learn more
                </button>
                <button className="bg-[#0071e3] text-white text-[14px] md:text-[15px] font-medium rounded-full px-[18px] py-[9px] hover:bg-[#0077ed] transition-all">
                  Buy
                </button>
              </div>
            </div>
          </div>
          
          {/* Right - 4 Product Cards Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-[18px] overflow-hidden bg-white h-[235px] md:h-[250px] flex items-center justify-center p-5 hover:shadow-lg transition-shadow cursor-pointer">
              <img 
                src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/airpods-4-hero-select-202409?wid=400&hei=400&fmt=png-alpha&.v=1724041668458"
                alt="AirPods 4"
                className="max-h-[170px] object-contain"
              />
            </div>
            <div className="rounded-[18px] overflow-hidden bg-white h-[235px] md:h-[250px] flex items-center justify-center p-5 hover:shadow-lg transition-shadow cursor-pointer">
              <img 
                src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQTR3?wid=400&hei=400&fmt=png-alpha&.v=1660803972361"
                alt="AirPods Case"
                className="max-h-[170px] object-contain"
              />
            </div>
            <div className="rounded-[18px] overflow-hidden bg-white h-[235px] md:h-[250px] flex items-center justify-center p-5 hover:shadow-lg transition-shadow cursor-pointer">
              <img 
                src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MWP22?wid=400&hei=400&fmt=png-alpha&.v=1591634795000"
                alt="AirPods Max"
                className="max-h-[170px] object-contain"
              />
            </div>
            <div className="rounded-[18px] overflow-hidden bg-white h-[235px] md:h-[250px] flex items-center justify-center p-5 hover:shadow-lg transition-shadow cursor-pointer">
              <img 
                src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/airpods-pro-2-hero-select-202409?wid=400&hei=400&fmt=png-alpha&.v=1724041669458"
                alt="AirPods Pro"
                className="max-h-[170px] object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ============================================
   SECTION 7: Fast Turnarounds - Service Cards
   ============================================ */
const FastServiceSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -340 : 340;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const serviceCards = [
    {
      image: "https://images.unsplash.com/photo-1621330396173-e41b1cafd17f?auto=format&fit=crop&q=80&w=600",
      label: "Quality First",
      title: "Every screen, every part,\nperfectly placed."
    },
    {
      image: "https://images.unsplash.com/photo-1580910051074-3eb694886f5f?auto=format&fit=crop&q=80&w=600",
      label: "Premium Touch",
      title: "Quality you can see,\ntouch and feel."
    },
    {
      image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&q=80&w=600",
      label: "Genuine Parts",
      title: "Powered by Official Parts.\nOEM and quality tested."
    },
    {
      image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&q=80&w=600",
      label: "Track Progress",
      title: "Track all your\nrepairs."
    }
  ];

  return (
    <section className="bg-white py-[70px]">
      {/* Section Header */}
      <div className="max-w-[1024px] mx-auto px-[22px] mb-8">
        <p className="text-[17px] font-normal text-[#6e6e73] mb-[6px]">Fast Service</p>
        <div className="flex justify-between items-end">
          <h2 className="text-[36px] md:text-[44px] font-semibold text-[#1d1d1f] leading-[1.1] tracking-[-0.015em]">
            Fast turnarounds without<br />cutting a single corner.
          </h2>
          <div className="hidden md:flex gap-2">
            <button 
              onClick={() => scroll("left")}
              className="w-[36px] h-[36px] rounded-full bg-[#f5f5f7] flex items-center justify-center hover:bg-[#e8e8ed] transition-colors"
            >
              <ChevronLeft size={20} className="text-[#1d1d1f]" />
            </button>
            <button 
              onClick={() => scroll("right")}
              className="w-[36px] h-[36px] rounded-full bg-[#f5f5f7] flex items-center justify-center hover:bg-[#e8e8ed] transition-colors"
            >
              <ChevronRight size={20} className="text-[#1d1d1f]" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Service Cards Carousel */}
      <div 
        ref={scrollRef}
        className="flex gap-[14px] px-[22px] overflow-x-auto no-scrollbar pb-4 scroll-smooth"
      >
        {serviceCards.map((card, index) => (
          <div 
            key={index}
            className="w-[280px] md:w-[300px] h-[360px] md:h-[380px] rounded-[20px] overflow-hidden flex-shrink-0 relative cursor-pointer group"
          >
            <img 
              src={card.image}
              alt={card.label}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="text-[11px] md:text-[12px] font-medium uppercase tracking-[0.06em] opacity-75 mb-2">{card.label}</p>
              <p className="text-[15px] md:text-[17px] font-semibold leading-[1.3] whitespace-pre-line">{card.title}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ============================================
   SECTION 8: Magical Connections - Accessories
   ============================================ */
const AccessoriesSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -320 : 320;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="bg-[#f5f5f7] py-[70px] overflow-hidden">
      {/* Section Header */}
      <div className="max-w-[1024px] mx-auto px-[22px] mb-8">
        <p className="text-[17px] font-normal text-[#6e6e73] mb-[6px]">Essential Add-ons</p>
        <div className="flex justify-between items-end">
          <h2 className="text-[40px] md:text-[48px] font-semibold text-[#1d1d1f] leading-[1.08] tracking-[-0.015em]">
            Magical connections.
          </h2>
          <div className="hidden md:flex gap-2">
            <button 
              onClick={() => scroll("left")}
              className="w-[36px] h-[36px] rounded-full bg-white flex items-center justify-center hover:bg-[#e8e8ed] transition-colors"
            >
              <ChevronLeft size={20} className="text-[#1d1d1f]" />
            </button>
            <button 
              onClick={() => scroll("right")}
              className="w-[36px] h-[36px] rounded-full bg-white flex items-center justify-center hover:bg-[#e8e8ed] transition-colors"
            >
              <ChevronRight size={20} className="text-[#1d1d1f]" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Accessories Carousel */}
      <div 
        ref={scrollRef}
        className="flex gap-[16px] px-[22px] overflow-x-auto no-scrollbar pb-4 scroll-smooth"
      >
        <ProductCard 
          image="https://images.unsplash.com/photo-1625480860249-be231806e6ef?auto=format&fit=crop&q=80&w=800"
          title="Accessories Lifestyle"
          cardType="lifestyle"
        />
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MLA22?wid=400&hei=400&fmt=png-alpha&.v=1555537632823"
          title="Mac Accessories"
          subtitle="Shop Mac Accessories"
          price="Available From ₹ 1,900"
          isNew={true}
        />
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MT0H3?wid=400&hei=400&fmt=png-alpha&.v=1693420963153"
          title="iPhone Accessories"
          subtitle="Shop iPhone Accessories"
          price="Available From ₹ 1,799"
          isNew={true}
        />
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQDP3?wid=400&hei=400&fmt=png-alpha&.v=1692823612024"
          title="iPad Accessories"
          subtitle="Shop iPad Accessories"
          price="Available From ₹ 19,999"
        />
      </div>
    </section>
  );
};

/* ============================================
   SECTION 9: Repair Section - Layered Cards
   ============================================ */
const RepairSection = () => {
  return (
    <section className="bg-white py-[70px]">
      {/* Section Header */}
      <div className="max-w-[1024px] mx-auto px-[22px] mb-10">
        <h2 className="text-[40px] md:text-[48px] font-semibold text-[#1d1d1f] leading-[1.1] tracking-[-0.015em]">
          Broken screen?<br />We&apos;ve got you covered.
        </h2>
      </div>
      
      <div className="max-w-[1200px] mx-auto px-[22px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Large Left Card */}
          <div className="rounded-[22px] overflow-hidden relative h-[480px] md:h-[520px] group">
            <img 
              src="https://images.unsplash.com/photo-1563203369-26f2e4a5ccf7?auto=format&fit=crop&q=80&w=1200"
              alt="Device Repair"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-transparent" />
            <div className="absolute top-8 left-8 right-8 text-white max-w-[380px]">
              <p className="text-[11px] md:text-[12px] font-medium uppercase tracking-[0.08em] opacity-75 mb-3">Expert Service</p>
              <h3 className="text-[28px] md:text-[32px] font-semibold leading-[1.12] mb-4">
                Accidents happen. It feels stressful, but it doesn&apos;t have to stay that way.
              </h3>
              <button className="bg-[#1d1d1f] text-white text-[14px] md:text-[15px] font-medium rounded-full px-[18px] py-[9px] hover:bg-[#333] transition-all mt-2">
                Get an Estimate
              </button>
            </div>
          </div>
          
          {/* Right Column - 2 Stacked Cards */}
          <div className="flex flex-col gap-5">
            {/* Top Right Card */}
            <div className="flex-1 rounded-[22px] overflow-hidden relative min-h-[235px] md:min-h-[247px] group">
              <img 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800"
                alt="Store Near You"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />
              <div className="absolute top-7 left-7 text-white max-w-[260px]">
                <p className="text-[10px] md:text-[11px] font-medium uppercase tracking-[0.08em] opacity-75 mb-2">Store Near You</p>
                <h3 className="text-[22px] md:text-[24px] font-semibold leading-[1.15] mb-3">
                  Find Your Expert Service.<br />Closer than you think.
                </h3>
                <button className="bg-[#0071e3] text-white text-[12px] md:text-[13px] font-medium rounded-full px-[14px] py-[7px] hover:bg-[#0077ed] transition-all">
                  Walk In
                </button>
              </div>
            </div>
            
            {/* Bottom Right Card */}
            <div className="flex-1 rounded-[22px] overflow-hidden relative min-h-[235px] md:min-h-[247px] group">
              <img 
                src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=800"
                alt="Certified Technicians"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
              <div className="absolute top-7 left-7 text-white max-w-[240px]">
                <p className="text-[10px] md:text-[11px] font-medium uppercase tracking-[0.08em] opacity-75 mb-2">Certified Technicians</p>
                <h3 className="text-[22px] md:text-[24px] font-semibold leading-[1.15]">
                  Your device in<br />expert hands.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ============================================
   Stats Section - Trust Indicators
   ============================================ */
const StatsSection = () => {
  const stats = [
    {
      icon: (
        <svg width="44" height="44" viewBox="0 0 48 48" fill="none" className="mb-3">
          <circle cx="24" cy="24" r="18" stroke="#86868b" strokeWidth="1.5" fill="none" />
          <path d="M24 14V24L29 29" stroke="#86868b" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      title: "5,000+ Devices Restored",
      description: "We've breathed new life into thousands of iPhones, Macs, and iPads.",
      link: "Start Repair"
    },
    {
      icon: (
        <svg width="44" height="44" viewBox="0 0 48 48" fill="none" className="mb-3">
          <rect x="10" y="10" width="28" height="28" rx="5" stroke="#86868b" strokeWidth="1.5" fill="none" />
          <path d="M17 24L22 29L31 19" stroke="#86868b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: "100% Genuine Inventory",
      description: "Every screen, battery, and chip comes directly from Apple. Authenticity you can trust.",
      link: "Shop Products"
    },
    {
      icon: (
        <svg width="44" height="44" viewBox="0 0 48 48" fill="none" className="mb-3">
          <path d="M24 6L28 18H40L30 26L34 38L24 30L14 38L18 26L8 18H20L24 6Z" stroke="#86868b" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
        </svg>
      ),
      title: "5 Convenient Stores",
      description: "Expert service is closer than you think. Walk in with a problem, walk out with peace of mind.",
      link: "Find a Store"
    }
  ];

  return (
    <section className="bg-[#f5f5f7] py-[70px] border-t border-[#d2d2d7]">
      <div className="max-w-[1024px] mx-auto px-[22px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              {stat.icon}
              <h4 className="text-[17px] md:text-[19px] font-semibold text-[#1d1d1f] mb-2">{stat.title}</h4>
              <p className="text-[14px] font-normal text-[#6e6e73] leading-[1.47] max-w-[260px] mb-3">
                {stat.description}
              </p>
              <a href="#" className="text-[#0066cc] text-[14px] font-normal hover:underline">
                {stat.link} {">"}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ============================================
   Miracle CTA Section - Dark Theme
   ============================================ */
const MiracleCTASection = () => {
  return (
    <section className="bg-[#1d1d1f] py-[90px] text-center">
      <div className="max-w-[700px] mx-auto px-[22px]">
        <h2 className="text-[40px] md:text-[48px] font-semibold text-white leading-[1.1] mb-5">
          Waiting on a miracle?<br />We&apos;re working on it.
        </h2>
        <p className="text-[15px] md:text-[17px] font-normal text-white/65 mb-9 max-w-[520px] mx-auto leading-[1.47]">
          Your device is in expert hands. Stay in the loop with real-time updates on your repair. No waiting, no wondering. It&apos;s ready when you are.
        </p>
        <div className="flex gap-3 md:gap-4 justify-center flex-wrap">
          <button className="bg-white text-[#1d1d1f] text-[15px] md:text-[17px] font-normal rounded-full px-[22px] py-[12px] hover:bg-gray-100 transition-all">
            Get Repair Status
          </button>
          <button className="text-white text-[15px] md:text-[17px] font-normal rounded-full px-[22px] py-[12px] border border-white/35 hover:bg-white/10 transition-all">
            Shop Products
          </button>
          <button className="text-white text-[15px] md:text-[17px] font-normal rounded-full px-[22px] py-[12px] border border-white/35 hover:bg-white/10 transition-all">
            Find a Store
          </button>
        </div>
      </div>
    </section>
  );
};

/* ============================================
   Footer - Apple-style Multi-column
   ============================================ */
const Footer = () => {
  const footerColumns = [
    {
      title: "Shop and Learn",
      links: ["Store", "Mac", "iPad", "iPhone", "Watch", "AirPods", "TV & Home", "AirTag", "Accessories", "Gift Cards"]
    },
    {
      title: "Apple Wallet",
      links: ["Wallet", "Apple Card", "Apple Pay", "Apple Cash"]
    },
    {
      title: "Account",
      links: ["Manage Your Apple ID", "Apple Store Account", "iCloud.com"]
    },
    {
      title: "Entertainment",
      links: ["Apple One", "Apple TV+", "Apple Music", "Apple Arcade", "Apple Fitness+", "Apple News+", "Apple Podcasts"]
    },
    {
      title: "Apple Store",
      links: ["Find a Store", "Genius Bar", "Today at Apple", "Group Reservations", "Apple Camp", "Apple Trade In", "Ways to Buy"]
    }
  ];

  return (
    <footer className="bg-[#f5f5f7] text-[12px] text-[#6e6e73] pt-5 pb-6">
      <div className="max-w-[1024px] mx-auto px-[22px]">
        {/* Disclaimers */}
        <div className="border-b border-[#d2d2d7] pb-3 mb-4 leading-[1.33] text-[11px] md:text-[12px]">
          <p className="mb-2">
            1. Trade-in values will vary based on the condition, year, and configuration of your eligible trade-in device. Not all devices are eligible for credit.
          </p>
          <p>
            2. Apple Intelligence will be available in beta on iPhone 15 Pro, iPhone 15 Pro Max, and iPad and Mac with M1 and later, with Siri and device language set to U.S. English.
          </p>
        </div>
        
        {/* Footer Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-x-4 gap-y-6 mb-6 text-[11px] md:text-[12px]">
          {footerColumns.map((column, index) => (
            <div key={index}>
              <h4 className="font-semibold text-[#1d1d1f] mb-[8px]">{column.title}</h4>
              <ul className="space-y-[5px]">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="hover:underline text-[#6e6e73] hover:text-[#1d1d1f] transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Bottom Footer */}
        <div className="pt-3 border-t border-[#d2d2d7]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <p className="text-[11px] md:text-[12px] text-[#6e6e73]">
              Copyright © 2026 IHDM. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] md:text-[12px]">
              <a href="#" className="hover:underline text-[#424245]">Privacy Policy</a>
              <span className="text-[#d2d2d7]">|</span>
              <a href="#" className="hover:underline text-[#424245]">Terms of Use</a>
              <span className="text-[#d2d2d7]">|</span>
              <a href="#" className="hover:underline text-[#424245]">Sales and Refunds</a>
              <span className="text-[#d2d2d7]">|</span>
              <a href="#" className="hover:underline text-[#424245]">Legal</a>
              <span className="text-[#d2d2d7]">|</span>
              <a href="#" className="hover:underline text-[#424245]">Site Map</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

/* ============================================
   Main Page Export
   ============================================ */
export default function Home() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <MainHero />
      <MacBookProHero />
      <ShopIPhoneSection />
      <DiscoverMacSection />
      <AppleWatchSection />
      <AirPodsSection />
      <FastServiceSection />
      <AccessoriesSection />
      <RepairSection />
      <StatsSection />
      <MiracleCTASection />
      <Footer />
    </main>
  );
}
