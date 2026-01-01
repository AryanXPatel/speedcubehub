"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";

// Featured category images for the floating product display
const floatingProducts = [
  {
    id: 1,
    name: "Podis",
    image: "/images/Category/Podi-Category.png",
    position: "md:left-[8%] md:top-[18%]",
    size: "md:w-44 md:h-44 lg:w-52 lg:h-52",
    floatClass: "hero-product-float-1",
    delay: "0s",
  },
  {
    id: 2,
    name: "Pickles",
    image: "/images/Category/Pickle-Thokku-Category.png",
    position: "md:right-[10%] md:top-[12%]",
    size: "md:w-40 md:h-40 lg:w-48 lg:h-48",
    floatClass: "hero-product-float-2",
    delay: "0.2s",
  },
  {
    id: 3,
    name: "Sweets",
    image: "/images/Category/Sweets-Category.png",
    position: "md:left-[18%] md:bottom-[22%]",
    size: "md:w-36 md:h-36 lg:w-44 lg:h-44",
    floatClass: "hero-product-float-3",
    delay: "0.4s",
  },
];

// Marquee text content
const marqueeText = "MADRAS";
const marqueeRepeat = 8;

export function HeroSection() {
  return (
    <section className="relative min-h-[100svh] md:min-h-screen flex flex-col overflow-hidden bg-[#0d1f14]">
      {/* Animated Background Blob */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="hero-blob absolute w-[300px] h-[300px] md:w-[600px] md:h-[600px] lg:w-[800px] lg:h-[800px] -top-[80px] -right-[80px] md:-top-[200px] md:-right-[200px] opacity-40 md:opacity-50" />
        <div
          className="hero-blob absolute w-[200px] h-[200px] md:w-[500px] md:h-[500px] lg:w-[700px] lg:h-[700px] -bottom-[60px] -left-[60px] md:-bottom-[150px] md:-left-[150px] opacity-30 md:opacity-40"
          style={{ animationDelay: "-5s" }}
        />
      </div>

      {/* Kolam pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23f5f0e1' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Decorative floating dots */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="hero-deco-dot absolute w-2 h-2 rounded-full bg-[#b8860b]"
            style={{
              left: `${15 + i * 18}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
          />
        ))}
      </div>

      {/* Desktop Floating Product Images - Hidden on mobile */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        {floatingProducts.map((product) => (
          <Link
            key={product.id}
            href={`/shop?category=${product.name.toLowerCase()}`}
            className={`hero-product-card absolute ${product.position} ${product.size} ${product.floatClass} pointer-events-auto hero-fade-in-scale`}
            style={{ animationDelay: product.delay }}
          >
            <div className="relative w-full h-full p-3">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover rounded-xl"
                sizes="(max-width: 768px) 120px, (max-width: 1024px) 160px, 200px"
              />
              {/* Category label */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#0d1f14]/80 backdrop-blur-sm rounded-full">
                <span className="text-xs font-medium text-[#b8860b] tracking-wider uppercase">
                  {product.name}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Main Content Container - Full centered layout for mobile */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 md:px-6 pt-16 md:pt-24 pb-20 md:pb-32">

        {/* Mobile Category Cards - Inline centered */}
        <div className="md:hidden flex justify-center gap-2 mb-6 hero-fade-in-scale">
          {floatingProducts.map((product, index) => (
            <Link
              key={product.id}
              href={`/shop?category=${product.name.toLowerCase()}`}
              className="hero-fade-in-scale"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative w-[100px] h-[100px] rounded-2xl overflow-hidden shadow-xl shadow-black/30 border border-[#b8860b]/20">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="100px"
                />
                {/* Category label */}
                <div className="absolute inset-x-0 bottom-0 py-1.5 bg-gradient-to-t from-[#0d1f14] via-[#0d1f14]/80 to-transparent">
                  <span className="block text-center text-[9px] font-bold text-[#b8860b] tracking-wider uppercase">
                    {product.name}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Small tagline above */}
        <p className="hero-fade-up text-[#b8860b] text-[10px] md:text-xs lg:text-sm tracking-[0.15em] md:tracking-[0.3em] uppercase mb-2 md:mb-6 font-medium">
          Handcrafted in Chennai
        </p>

        {/* Giant Typography - THE TASTE OF */}
        <div className="hero-fade-up-delay-1 text-center mb-0 md:mb-2">
          <span className="font-serif text-[#f5f0e1]/90 text-lg md:text-3xl lg:text-5xl tracking-wide">
            The Taste of
          </span>
        </div>

        {/* MADRAS - Giant with shimmer effect */}
        <h1 className="hero-fade-up-delay-2 font-serif hero-giant-text hero-text-shimmer mb-2 md:mb-8 text-[3.5rem] leading-none md:text-7xl lg:text-8xl xl:text-[120px]">
          Madras
        </h1>

        {/* Single line tagline */}
        <p className="hero-fade-up-delay-3 text-[#f5f0e1]/60 text-xs md:text-base lg:text-xl max-w-[260px] md:max-w-md text-center mb-5 md:mb-10 font-light">
          Pure tradition. Zero preservatives.
        </p>

        {/* Single CTA Button */}
        <div className="hero-fade-up-delay-3">
          <Link
            href="/shop"
            className="group relative inline-flex items-center gap-2 md:gap-3 px-5 md:px-10 py-3 md:py-5 bg-[#b8860b] hover:bg-[#d4a017] text-[#0d1f14] font-bold text-sm md:text-lg rounded-full transition-all duration-500 shadow-2xl shadow-[#b8860b]/20 hover:shadow-[#b8860b]/40 hover:scale-105"
          >
            <span className="relative z-10">Shop Now</span>
            <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-2 transition-transform duration-300" />
            {/* Button glow effect */}
            <div className="absolute inset-0 rounded-full bg-[#b8860b] blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
          </Link>
        </div>

        {/* Stats Badge - Compact */}
        <div className="hero-fade-up-delay-3 mt-5 md:mt-12 flex items-center">
          <div className="hero-stats-badge px-3 md:px-5 py-2 md:py-3 rounded-full flex items-center gap-2.5 md:gap-4">
            <div className="text-center">
              <p className="text-[#b8860b] font-bold text-xs md:text-lg">10K+</p>
              <p className="text-[#f5f0e1]/40 text-[7px] md:text-[10px] uppercase tracking-wide">
                Customers
              </p>
            </div>
            <div className="w-px h-5 md:h-8 bg-[#b8860b]/20" />
            <div className="text-center">
              <p className="text-[#b8860b] font-bold text-xs md:text-lg">50+</p>
              <p className="text-[#f5f0e1]/40 text-[7px] md:text-[10px] uppercase tracking-wide">
                Products
              </p>
            </div>
            <div className="w-px h-5 md:h-8 bg-[#b8860b]/20" />
            <div className="text-center">
              <p className="text-[#b8860b] font-bold text-xs md:text-lg">28</p>
              <p className="text-[#f5f0e1]/40 text-[7px] md:text-[10px] uppercase tracking-wide">
                States
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Infinite Marquee at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden bg-gradient-to-t from-[#0d1f14] to-transparent pt-12 md:pt-16 pb-3 md:pb-4">
        <div className="hero-marquee-track">
          {[...Array(marqueeRepeat * 2)].map((_, i) => (
            <span
              key={i}
              className="hero-marquee-text font-serif mx-4 md:mx-8 select-none text-4xl md:text-6xl lg:text-7xl"
            >
              {marqueeText}
              <span className="mx-4 md:mx-8 text-[#b8860b]/30">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-16 md:bottom-20 left-1/2 -translate-x-1/2 hero-scroll-indicator">
        <ChevronDown className="w-5 h-5 md:w-6 md:h-6 text-[#f5f0e1]/30" />
      </div>

      {/* Side decorative text */}
      <div className="hidden xl:block absolute left-6 top-1/2 -translate-y-1/2 -rotate-90 origin-center">
        <span className="text-[#f5f0e1]/10 text-xs tracking-[0.4em] uppercase font-light">
          Est. 2020 • Chennai
        </span>
      </div>
      <div className="hidden xl:block absolute right-6 top-1/2 -translate-y-1/2 rotate-90 origin-center">
        <span className="text-[#f5f0e1]/10 text-xs tracking-[0.4em] uppercase font-light">
          Pure • Traditional • Authentic
        </span>
      </div>
    </section>
  );
}
