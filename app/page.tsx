"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingBag } from "lucide-react";

/* --- Navbar --- */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white"}`}>
      <div className="max-w-[980px] mx-auto h-[44px] flex justify-between items-center px-4 md:px-6">
        <Link href="/" className="flex items-center gap-1">
          <span className="font-semibold text-[21px] tracking-tight text-[#1d1d1f]">IHDM</span>
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="#1d1d1f">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.21-1.96 1.07-3.11-1.05.05-2.31.72-3.06 1.61-.65.77-1.22 2-1.06 3.16 1.17.09 2.37-.81 3.05-1.66z"/>
          </svg>
        </Link>
        <div className="hidden md:flex gap-8 text-[12px] font-normal text-[#1d1d1f]/80">
          {["Mac", "iPad", "iPhone", "Watch", "AirPods", "Accessories", "Support"].map((item) => (
            <Link key={item} href="#" className="hover:text-black transition-opacity">{item}</Link>
          ))}
        </div>
        <div className="flex gap-5 text-[#1d1d1f]/80">
          <Search size={15} strokeWidth={1.5} className="cursor-pointer hover:text-black" />
          <ShoppingBag size={15} strokeWidth={1.5} className="cursor-pointer hover:text-black" />
        </div>
      </div>
    </nav>
  );
};

/* --- Main Hero Section --- */
const MainHero = () => {
  return (
    <section className="w-full pt-[44px] relative h-[580px] overflow-hidden">
      <img 
        src="https://images.unsplash.com/photo-1512054502232-10a0a035d672?auto=format&fit=crop&q=80&w=2000" 
        alt="Person using iPhone" 
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
        <h1 className="text-[56px] font-semibold tracking-[-0.005em] leading-[1.05] mb-2">
          Revive the Magic.
        </h1>
        <h1 className="text-[56px] font-semibold tracking-[-0.005em] leading-[1.05] mb-2">
          Rediscover the Power.
        </h1>
        <p className="text-[21px] font-normal mt-2 mb-6 max-w-[600px] px-6 text-white/90">
          Pre-owned Apple devices, handpicked for brilliance. It&apos;s like new, but with a story. Experience the iHDM difference.
        </p>
        <div className="flex gap-4">
          <button className="bg-[#0071e3] text-white text-[17px] font-normal rounded-full px-[22px] py-[12px] hover:bg-[#0077ed] transition-all">
            Learn more
          </button>
          <button className="bg-transparent text-white text-[17px] font-normal rounded-full px-[22px] py-[12px] border border-white/60 hover:bg-white/10 transition-all">
            Buy
          </button>
        </div>
      </div>
    </section>
  );
};

/* --- MacBook Pro Hero --- */
const MacBookProHero = () => {
  return (
    <section className="w-full bg-[#f5f5f7] py-[80px]">
      <div className="max-w-[980px] mx-auto text-center px-6">
        <h2 className="text-[56px] font-semibold tracking-[-0.005em] leading-[1.05] text-[#1d1d1f] mb-1">
          MacBook Pro
        </h2>
        <p className="text-[21px] font-normal text-[#1d1d1f] mb-4 max-w-[700px] mx-auto">
          A turbocharged workhorse. Every time you open the lid, you&apos;re ready to push limits. The M3 chip doesn&apos;t just process—it anticipates. Performance that pro.
        </p>
        <div className="flex gap-4 justify-center mb-10">
          <button className="bg-[#0071e3] text-white text-[17px] font-normal rounded-full px-[22px] py-[12px] hover:bg-[#0077ed] transition-all">
            Learn more
          </button>
          <button className="text-[#0071e3] text-[17px] font-normal rounded-full px-[22px] py-[12px] border border-[#0071e3] hover:bg-[#0071e3] hover:text-white transition-all">
            Buy
          </button>
        </div>
        <img 
          src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1697311054290" 
          alt="MacBook Pro" 
          className="w-full max-w-[700px] mx-auto h-auto object-contain"
        />
      </div>
    </section>
  );
};

/* --- Product Card --- */
const ProductCard = ({ 
  image, 
  title, 
  subtitle, 
  price, 
  isNew = false, 
  isLifestyle = false,
  colors = []
}: { 
  image: string; 
  title: string; 
  subtitle?: string; 
  price?: string; 
  isNew?: boolean;
  isLifestyle?: boolean;
  colors?: string[];
}) => {
  if (isLifestyle) {
    return (
      <div className="w-[400px] h-[500px] rounded-[18px] overflow-hidden flex-shrink-0 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.08)] cursor-pointer hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-shadow duration-300">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
    );
  }
  
  return (
    <div className="w-[280px] h-[500px] rounded-[18px] overflow-hidden flex-shrink-0 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.08)] flex flex-col cursor-pointer hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-shadow duration-300">
      <div className="flex-1 flex items-center justify-center p-6 bg-[#fafafa]">
        <img src={image} alt={title} className="max-w-full max-h-[280px] object-contain" />
      </div>
      
      {colors.length > 0 && (
        <div className="flex justify-center gap-[6px] py-4">
          {colors.map((color, i) => (
            <div 
              key={i} 
              className="w-[12px] h-[12px] rounded-full border border-gray-200" 
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      )}
      
      <div className="px-5 pb-5">
        {isNew && <span className="text-[12px] font-normal text-[#bf4800] block mb-1">New</span>}
        <h3 className="text-[19px] font-semibold text-[#1d1d1f] mb-1">{title}</h3>
        {subtitle && <p className="text-[14px] font-normal text-[#6e6e73]">{subtitle}</p>}
        {price && <p className="text-[14px] font-normal text-[#6e6e73] mt-1">{price}</p>}
      </div>
    </div>
  );
};

/* --- Shop iPhone Section --- */
const ShopIPhoneSection = () => {
  return (
    <section className="bg-white py-[60px] overflow-hidden">
      <div className="max-w-[980px] mx-auto px-6 mb-6">
        <p className="text-[17px] font-normal text-[#6e6e73] mb-1">Shop iPhone</p>
        <h2 className="text-[48px] font-semibold text-[#1d1d1f] leading-[1.08] tracking-[-0.003em]">
          Designed to be loved.
        </h2>
      </div>
      
      <div className="flex gap-4 px-6 overflow-x-auto no-scrollbar pb-6">
        <ProductCard 
          image="https://images.unsplash.com/photo-1512054502232-10a0a035d672?auto=format&fit=crop&q=80&w=800&h=1000"
          title=""
          isLifestyle={true}
        />
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-1inch-naturaltitanium?wid=5120&hei=2880&fmt=p-jpg&qlt=80&.v=1692845702708"
          title="iPhone 17 Pro"
          subtitle="All out. Pro."
          price="From ₹ 134,900"
          isNew={true}
          colors={["#C4B6A6", "#4A4845", "#F5F5F0", "#3B3B3D"]}
        />
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-pink?wid=5120&hei=2880&fmt=p-jpg&qlt=80&.v=1692923780079"
          title="iPhone 17"
          subtitle="Awe Dropping."
          price="From ₹ 99,900"
          isNew={true}
          colors={["#F4D4E4", "#F0F2E8", "#D4E4F4", "#F4E8D4", "#2E3436"]}
        />
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-blue?wid=5120&hei=2880&fmt=p-jpg&qlt=80&.v=1692923777972"
          title="iPhone Air"
          subtitle="The future feels like."
          price="From ₹ 69,900"
          isNew={true}
          colors={["#D4E8F4", "#F5F5F0", "#F4E4D4", "#E8E4F4"]}
        />
      </div>
    </section>
  );
};

/* --- Discover Mac Section --- */
const DiscoverMacSection = () => {
  return (
    <section className="bg-[#f5f5f7] py-[60px] overflow-hidden">
      <div className="max-w-[980px] mx-auto px-6 mb-6">
        <p className="text-[17px] font-normal text-[#6e6e73] mb-1">Discover Mac</p>
        <h2 className="text-[48px] font-semibold text-[#1d1d1f] leading-[1.08] tracking-[-0.003em]">
          Power without limits.
        </h2>
      </div>
      
      <div className="flex gap-4 px-6 overflow-x-auto no-scrollbar pb-6">
        <ProductCard 
          image="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800&h=1000"
          title=""
          isLifestyle={true}
        />
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mac-studio-select-202306?wid=452&hei=420&fmt=jpeg&qlt=95&.v=1684345161143"
          title="Mac Studio"
          subtitle="More power to you."
          price="From ₹ 429,900"
          isNew={true}
        />
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=452&hei=420&fmt=jpeg&qlt=95&.v=1697311054290"
          title="MacBook Pro M5"
          subtitle="Supercharged by M5."
          price="From ₹ 159,900"
          isNew={true}
        />
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba15-midnight-select-202306?wid=452&hei=420&fmt=jpeg&qlt=95&.v=1684518479412"
          title="MacBook Air"
          subtitle="Built for Apple Intelligence."
          price="From ₹ 99,900"
          isNew={true}
        />
      </div>
    </section>
  );
};

/* --- Apple Watch Section --- */
const AppleWatchSection = () => {
  return (
    <section className="bg-white py-[80px]">
      <div className="max-w-[980px] mx-auto text-center px-6">
        <div className="flex items-center justify-center gap-2 mb-1">
          <svg viewBox="0 0 24 24" className="w-[40px] h-[40px]" fill="#1d1d1f">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.21-1.96 1.07-3.11-1.05.05-2.31.72-3.06 1.61-.65.77-1.22 2-1.06 3.16 1.17.09 2.37-.81 3.05-1.66z"/>
          </svg>
          <span className="text-[40px] font-semibold text-[#1d1d1f] tracking-[0.007em]">WATCH</span>
        </div>
        
        <p className="text-[17px] font-semibold tracking-[0.02em] text-[#bf4800] mb-4">SERIES 10</p>
        
        <p className="max-w-[620px] mx-auto text-[17px] font-normal text-[#1d1d1f] leading-[1.47] mb-6">
          The thinnest, most advanced display we&apos;ve ever created, yet it feels weightless on your wrist. It watches over your health. Connects you to your world. And motivates every move. A tiny device. A massive leap forward.
        </p>
        
        <div className="flex gap-4 justify-center mb-10">
          <button className="text-[17px] font-normal text-[#1d1d1f] rounded-full px-[21px] py-[11px] border border-[#1d1d1f] hover:bg-[#1d1d1f] hover:text-white transition-all">
            Learn more
          </button>
          <button className="text-[17px] font-normal text-[#1d1d1f] rounded-full px-[21px] py-[11px] border border-[#1d1d1f] hover:bg-[#1d1d1f] hover:text-white transition-all">
            Buy Now
          </button>
        </div>
        
        <img 
          src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/watch-s10-digitalmat-gallery-1-202409?wid=728&hei=666&fmt=png-alpha&.v=1724956069498" 
          alt="Apple Watch Series 10" 
          className="w-full max-w-[500px] mx-auto h-auto object-contain"
        />
      </div>
    </section>
  );
};

/* --- AirPods Section --- */
const AirPodsSection = () => {
  return (
    <section className="bg-[#f5f5f7] py-[60px]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Left - Large AirPods Image */}
          <div className="rounded-[18px] overflow-hidden relative h-[500px] bg-[#e8e8ed]">
            <img 
              src="https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&q=80&w=1000" 
              alt="AirPods" 
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-8 left-8 text-white">
              <h2 className="text-[40px] font-semibold mb-2">AirPods 4</h2>
              <p className="text-[17px] font-normal text-white/80 mb-4">Iconic sound. Now with Active Noise Cancellation.</p>
              <div className="flex gap-3">
                <button className="bg-white text-black text-[14px] font-normal rounded-full px-[16px] py-[8px] hover:bg-white/90">
                  Learn more
                </button>
                <button className="bg-[#0071e3] text-white text-[14px] font-normal rounded-full px-[16px] py-[8px] hover:bg-[#0077ed]">
                  Buy
                </button>
              </div>
            </div>
          </div>
          
          {/* Right - 4 smaller cards */}
          <div className="grid grid-cols-2 gap-5">
            <div className="rounded-[18px] overflow-hidden bg-white h-[240px] flex items-center justify-center p-4">
              <img 
                src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/airpods-4-hero-select-202409?wid=400&hei=400&fmt=jpeg&qlt=95"
                alt="AirPods"
                className="max-h-[160px] object-contain"
              />
            </div>
            <div className="rounded-[18px] overflow-hidden bg-white h-[240px] flex items-center justify-center p-4">
              <img 
                src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQTR3?wid=400&hei=400&fmt=jpeg&qlt=95"
                alt="AirPods Case"
                className="max-h-[160px] object-contain"
              />
            </div>
            <div className="rounded-[18px] overflow-hidden bg-white h-[240px] flex items-center justify-center p-4">
              <img 
                src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MWP22?wid=400&hei=400&fmt=jpeg&qlt=95"
                alt="AirPods Max"
                className="max-h-[160px] object-contain"
              />
            </div>
            <div className="rounded-[18px] overflow-hidden bg-white h-[240px] flex items-center justify-center p-4">
              <img 
                src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/airpods-pro-2-hero-select-202409?wid=400&hei=400&fmt=jpeg&qlt=95"
                alt="AirPods Pro"
                className="max-h-[160px] object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* --- Fast Service Section --- */
const FastServiceSection = () => {
  return (
    <section className="bg-white py-[60px]">
      <div className="max-w-[980px] mx-auto px-6 mb-8">
        <p className="text-[17px] font-normal text-[#6e6e73] mb-1">Fast Service</p>
        <h2 className="text-[48px] font-semibold text-[#1d1d1f] leading-[1.08] tracking-[-0.003em]">
          Fast turnarounds without<br />cutting a single corner.
        </h2>
      </div>
      
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-[18px] overflow-hidden bg-[#f5f5f7] h-[280px] relative">
            <img 
              src="https://images.unsplash.com/photo-1621330396173-e41b1cafd17f?auto=format&fit=crop&q=80&w=600"
              alt="Screen repair"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
              <p className="text-white text-[14px] font-medium leading-tight">Every screen, every part,<br/>perfectly placed.</p>
            </div>
          </div>
          
          <div className="rounded-[18px] overflow-hidden bg-[#f5f5f7] h-[280px] relative">
            <img 
              src="https://images.unsplash.com/photo-1580910051074-3eb694886f5f?auto=format&fit=crop&q=80&w=600"
              alt="Quality repair"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
              <p className="text-white text-[14px] font-medium leading-tight">Quality you can see,<br/>quality you can feel.</p>
            </div>
          </div>
          
          <div className="rounded-[18px] overflow-hidden bg-[#f5f5f7] h-[280px] relative">
            <img 
              src="https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&q=80&w=600"
              alt="Official parts"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
              <p className="text-white text-[14px] font-medium leading-tight">Powered by Official Parts,<br/>OEM and quality tested.</p>
            </div>
          </div>
          
          <div className="rounded-[18px] overflow-hidden bg-[#f5f5f7] h-[280px] relative">
            <img 
              src="https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&q=80&w=600"
              alt="Track repairs"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
              <p className="text-white text-[14px] font-medium leading-tight">Track all your<br/>repairs.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* --- Accessories Section --- */
const AccessoriesSection = () => {
  return (
    <section className="bg-[#f5f5f7] py-[60px] overflow-hidden">
      <div className="max-w-[980px] mx-auto px-6 mb-6">
        <p className="text-[17px] font-normal text-[#6e6e73] mb-1">Essential Add-ons</p>
        <h2 className="text-[48px] font-semibold text-[#1d1d1f] leading-[1.08] tracking-[-0.003em]">
          Magical connections.
        </h2>
      </div>
      
      <div className="flex gap-4 px-6 overflow-x-auto no-scrollbar pb-6">
        <ProductCard 
          image="https://images.unsplash.com/photo-1625480860249-be231806e6ef?auto=format&fit=crop&q=80&w=800"
          title=""
          isLifestyle={true}
        />
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MLA22?wid=400&hei=400&fmt=jpeg&qlt=95"
          title="Mac Accessories"
          subtitle="Shop Mac Accessories"
          price="Available From ₹ 1,900"
          isNew={true}
        />
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MT0H3?wid=400&hei=400&fmt=jpeg&qlt=95"
          title="iPhone Accessories"
          subtitle="Shop iPhone Accessories"
          price="Available From ₹ 1,799"
          isNew={true}
        />
        <ProductCard 
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQDP3?wid=400&hei=400&fmt=jpeg&qlt=95"
          title="iPad Accessories"
          subtitle="Shop iPad Accessories"
          price="Available From ₹ 19,999"
        />
      </div>
    </section>
  );
};

/* --- Repair Section --- */
const RepairSection = () => {
  return (
    <section className="bg-white py-[60px]">
      <div className="max-w-[980px] mx-auto px-6 mb-8">
        <h2 className="text-[48px] font-semibold text-[#1d1d1f] leading-[1.08] tracking-[-0.003em]">
          Broken screen?<br />We&apos;ve got you covered.
        </h2>
      </div>
      
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 h-auto md:h-[500px]">
          {/* Large Left Card */}
          <div className="rounded-[18px] overflow-hidden relative h-[500px] md:h-full">
            <img 
              src="https://images.unsplash.com/photo-1563203369-26f2e4a5ccf7?auto=format&fit=crop&q=80&w=1200" 
              alt="iPad Repair" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="absolute top-8 left-8 text-white max-w-[340px]">
              <p className="text-[12px] font-normal uppercase tracking-wider mb-2 opacity-80">Expert Service</p>
              <h3 className="text-[28px] font-semibold leading-[1.14] mb-3">
                Accidents happen. It feels stressful, but it doesn&apos;t have to stay that way.
              </h3>
              <button className="bg-[#1d1d1f] text-white text-[14px] font-normal rounded-full px-[16px] py-[8px] mt-4 hover:bg-[#333] transition-all">
                Get an Estimate
              </button>
            </div>
          </div>
          
          <div className="flex flex-col gap-5">
            {/* Top Right Card */}
            <div className="flex-1 rounded-[18px] overflow-hidden relative min-h-[240px]">
              <img 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800" 
                alt="Store Near You" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30"></div>
              <div className="absolute top-6 left-6 text-white">
                <p className="text-[12px] font-normal opacity-80 mb-1">Store Near You</p>
                <h3 className="text-[21px] font-semibold leading-tight mb-1">
                  Find Your Expert Service.<br/>Closer than you think.
                </h3>
                <button className="bg-[#0071e3] text-white text-[12px] font-normal rounded-full px-[14px] py-[6px] mt-3 hover:bg-[#0077ed] transition-all">
                  Walk In
                </button>
              </div>
            </div>
            
            {/* Bottom Right Card */}
            <div className="flex-1 rounded-[18px] overflow-hidden relative min-h-[240px]">
              <img 
                src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=800" 
                alt="Certified Technicians" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="absolute top-6 left-6 text-white">
                <p className="text-[12px] font-normal opacity-80 mb-1">Certified Technicians.</p>
                <h3 className="text-[21px] font-semibold leading-tight">
                  Your device in<br/>expert hands.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* --- Stats Section --- */
const StatsSection = () => {
  return (
    <section className="bg-[#f5f5f7] py-[60px] border-t border-[#d2d2d7]">
      <div className="max-w-[980px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
        <div className="flex flex-col items-center">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#6e6e73" strokeWidth="1.5" className="mb-3">
            <path d="M24 4L44 14V34L24 44L4 34V14L24 4Z" />
            <path d="M24 4V24" />
            <path d="M4 14L24 24L44 14" />
            <path d="M24 24V44" />
          </svg>
          <h4 className="text-[17px] font-semibold text-[#1d1d1f] mb-2">5,000+ Devices Restored.</h4>
          <p className="text-[14px] font-normal text-[#6e6e73] leading-[1.42] max-w-[260px] mb-3">
            We&apos;ve breathed new life into thousands of iPhones, Macs, and iPads.
          </p>
          <a href="#" className="text-[#0066cc] text-[14px] font-normal hover:underline">Start Repair</a>
        </div>
        
        <div className="flex flex-col items-center">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#6e6e73" strokeWidth="1.5" className="mb-3">
            <path d="M24 4L44 14V34L24 44L4 34V14L24 4Z" />
            <path d="M24 4V24" />
            <path d="M4 14L24 24L44 14" />
            <path d="M24 24V44" />
          </svg>
          <h4 className="text-[17px] font-semibold text-[#1d1d1f] mb-2">100% Genuine Inventory.</h4>
          <p className="text-[14px] font-normal text-[#6e6e73] leading-[1.42] max-w-[260px] mb-3">
            Every screen, battery, and chip comes directly from Apple. Authenticity you can trust, performance you can feel.
          </p>
          <a href="#" className="text-[#0066cc] text-[14px] font-normal hover:underline">Shop Products</a>
        </div>
        
        <div className="flex flex-col items-center">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#6e6e73" strokeWidth="1.5" className="mb-3">
            <path d="M24 4L44 14V34L24 44L4 34V14L24 4Z" />
            <path d="M24 4V24" />
            <path d="M4 14L24 24L44 14" />
            <path d="M24 24V44" />
          </svg>
          <h4 className="text-[17px] font-semibold text-[#1d1d1f] mb-2">5 Convenient Locations.</h4>
          <p className="text-[14px] font-normal text-[#6e6e73] leading-[1.42] max-w-[260px] mb-3">
            Expert service is closer than you think. Walk in with a problem, walk out with peace of mind.
          </p>
          <a href="#" className="text-[#0066cc] text-[14px] font-normal hover:underline">Find a Store</a>
        </div>
      </div>
    </section>
  );
};

/* --- Miracle CTA Section --- */
const MiracleCTASection = () => {
  return (
    <section className="bg-[#1d1d1f] py-[80px] text-center">
      <div className="max-w-[700px] mx-auto px-6">
        <h2 className="text-[40px] font-semibold text-white leading-[1.1] mb-4">
          Waiting on a miracle?<br />We&apos;re working on it.
        </h2>
        <p className="text-[17px] font-normal text-white/70 mb-8 max-w-[500px] mx-auto">
          Your device is in expert hands. Stay in the loop with real-time updates on your repair. No waiting, no wondering. Its ready when you are.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button className="bg-white text-[#1d1d1f] text-[17px] font-normal rounded-full px-[21px] py-[11px] hover:bg-gray-100 transition-all">
            Get Repair Status
          </button>
          <button className="text-white text-[17px] font-normal rounded-full px-[21px] py-[11px] border border-white/40 hover:bg-white/10 transition-all">
            Shop Products
          </button>
          <button className="text-white text-[17px] font-normal rounded-full px-[21px] py-[11px] border border-white/40 hover:bg-white/10 transition-all">
            Find a Store
          </button>
        </div>
      </div>
    </section>
  );
};

/* --- Footer --- */
const Footer = () => {
  return (
    <footer className="bg-[#f5f5f7] text-[12px] text-[#6e6e73] pt-4 pb-6">
      <div className="max-w-[980px] mx-auto px-6">
        <div className="border-b border-[#d2d2d7] pb-4 mb-4 leading-[1.33]">
          <p className="mb-2">1. Trade-in values will vary based on the condition, year, and configuration of your eligible trade-in device. Not all devices are eligible for credit.</p>
          <p>2. Apple Intelligence will be available in beta on iPhone 15 Pro, iPhone 15 Pro Max, and iPad and Mac with M1 and later, with Siri and device language set to U.S. English.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-6 text-[12px]">
          <div>
            <h4 className="font-semibold text-[#1d1d1f] mb-2">Shop and Learn</h4>
            <ul className="space-y-1">
              {["Store", "Mac", "iPad", "iPhone", "Watch", "AirPods", "TV & Home", "AirTag", "Accessories", "Gift Cards"].map(i => <li key={i}><a href="#" className="hover:underline">{i}</a></li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-[#1d1d1f] mb-2">Apple Wallet</h4>
            <ul className="space-y-1">
              {["Wallet", "Apple Card", "Apple Pay", "Apple Cash"].map(i => <li key={i}><a href="#" className="hover:underline">{i}</a></li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-[#1d1d1f] mb-2">Account</h4>
            <ul className="space-y-1">
              {["Manage Your Apple ID", "Apple Store Account", "iCloud.com"].map(i => <li key={i}><a href="#" className="hover:underline">{i}</a></li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-[#1d1d1f] mb-2">Entertainment</h4>
            <ul className="space-y-1">
              {["Apple One", "Apple TV+", "Apple Music", "Apple Arcade", "Apple Fitness+", "Apple News+", "Apple Podcasts"].map(i => <li key={i}><a href="#" className="hover:underline">{i}</a></li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-[#1d1d1f] mb-2">Apple Store</h4>
            <ul className="space-y-1">
              {["Find a Store", "Genius Bar", "Today at Apple", "Group Reservations", "Apple Camp", "Apple Trade In", "Ways to Buy"].map(i => <li key={i}><a href="#" className="hover:underline">{i}</a></li>)}
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between pt-4 border-t border-[#d2d2d7] text-[12px]">
          <p className="mb-2 md:mb-0">Copyright © 2026 IHDM. All rights reserved.</p>
          <div className="flex flex-wrap gap-2 text-[#424245]">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <span className="text-[#d2d2d7]">|</span>
            <a href="#" className="hover:underline">Terms of Use</a>
            <span className="text-[#d2d2d7]">|</span>
            <a href="#" className="hover:underline">Sales and Refunds</a>
            <span className="text-[#d2d2d7]">|</span>
            <a href="#" className="hover:underline">Legal</a>
            <span className="text-[#d2d2d7]">|</span>
            <a href="#" className="hover:underline">Site Map</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

/* --- Main Page --- */
export default function Home() {
  return (
    <main className="min-h-screen bg-white">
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
