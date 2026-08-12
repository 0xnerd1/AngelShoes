import React, { useState, useEffect, useMemo } from 'react';
import { Product } from '../../types';
import ProductCard from '../ProductCard';
import Marquee from '../Marquee';
import { 
  ArrowRight, 
  Truck, 
  MapPin, 
  Award, 
  Headphones, 
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Sparkles,
  Pause,
  Play,
  BookOpen,
  Clock,
  ExternalLink,
  ShieldCheck,
  Globe,
  Zap
} from 'lucide-react';

interface HomeViewProps {
  products: Product[];
  onAddToCart: (productId: string, size: number, color: string) => void;
  onWishlistToggle: (productId: string) => void;
  wishlist: string[];
  onQuickView: (product: Product) => void;
  onViewDetails: (productId: string) => void;
  setCurrentPage: (page: string) => void;
  onFilterCategory: (category: string) => void;
}

export default function HomeView({
  products,
  onAddToCart,
  onWishlistToggle,
  wishlist,
  onQuickView,
  onViewDetails,
  setCurrentPage,
  onFilterCategory
}: HomeViewProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Big Hero Moving Image Slider State
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);

  // Shoe Articles & Stories Moving Slider State
  const [currentArticleSlide, setCurrentArticleSlide] = useState(0);
  const [isArticlePaused, setIsArticlePaused] = useState(false);

  const heroSlides = [
    {
      id: 1,
      tag: "RELEASE 2026",
      title: "ANGEL SHOES ATHLETIC GEAR",
      highlightWord: "ATHLETIC GEAR",
      buttonText: "SHOP ATHLETIC",
      category: "Running",
      fontClass: "font-black tracking-tighter uppercase font-sans",
      image: "/assets/home/hero-1.jpg",
      badgeBg: "bg-[#d09b68]",
      badgeText: "text-[#1a120b]"
    },
    {
      id: 2,
      tag: "SPEED LINE",
      title: "AERO-FLY VOLT MARATHON RUNNER",
      highlightWord: "MARATHON RUNNER",
      buttonText: "EXPLORE SPEED",
      category: "Running",
      fontClass: "font-black tracking-tight uppercase italic font-sans",
      image: "/assets/home/hero-2.jpg",
      badgeBg: "bg-sky-400",
      badgeText: "text-black"
    },
    {
      id: 3,
      tag: "ARTISAN CRAFT",
      title: "ITALIAN CALFSKIN DRESS OXFORDS",
      highlightWord: "DRESS OXFORDS",
      buttonText: "DISCOVER FORMAL",
      category: "Formal",
      fontClass: "font-serif font-black tracking-normal uppercase",
      image: "/assets/home/hero-3.jpg",
      badgeBg: "bg-amber-500",
      badgeText: "text-black"
    },
    {
      id: 4,
      tag: "URBAN ESSENTIALS",
      title: "MINIMALIST CREAM LEATHER SNEAKERS",
      highlightWord: "LEATHER SNEAKERS",
      buttonText: "SHOP CASUAL",
      category: "Casual",
      fontClass: "font-black tracking-widest uppercase font-sans",
      image: "/assets/home/hero-4.jpg",
      badgeBg: "bg-emerald-500",
      badgeText: "text-white"
    },
    {
      id: 5,
      tag: "PRO BASKETBALL",
      title: "HIGH-TOP COURT DOMINATOR SNEAKERS",
      highlightWord: "COURT DOMINATOR",
      buttonText: "SHOP BASKETBALL",
      category: "Sports",
      fontClass: "font-black uppercase tracking-tighter italic font-sans",
      image: "/assets/home/hero-5.jpg",
      badgeBg: "bg-purple-500",
      badgeText: "text-white"
    },
    {
      id: 6,
      tag: "TRAIL & OUTDOOR",
      title: "WATERPROOF ALL-TERRAIN TRAIL RUNNERS",
      highlightWord: "ALL-TERRAIN RUNNERS",
      buttonText: "SHOP TRAIL",
      category: "Sports",
      fontClass: "font-extrabold uppercase tracking-wide font-sans",
      image: "/assets/home/hero-6.jpg",
      badgeBg: "bg-orange-500",
      badgeText: "text-black"
    }
  ];

  const shoeArticles = [
    {
      id: "art-1",
      title: "The Postural Science Behind Ergonomic Arch Alignment",
      category: "Foot Health & Technology",
      readTime: "4 min read",
      author: "Dr. Marcus Vance, Podiatrist",
      image: "/assets/home/art-1.jpg",
      excerpt: "How contoured cork footbeds and dual-density midsoles reduce spinal shock by up to 34% during daily city walking.",
      productId: "prod-5",
      productName: "Comfort Walking Shoe",
      productPrice: "$79.99"
    },
    {
      id: "art-2",
      title: "Carbon Energy Return: Testing Marathon Flight Tech",
      category: "Performance Innovation",
      readTime: "5 min read",
      author: "Elena Rostova, Biomechanics Lead",
      image: "/assets/home/art-2.jpg",
      excerpt: "Inside the laboratory trials of carbon composite plates engineered to boost runner propulsion and leg freshness over 26.2 miles.",
      productId: "prod-30",
      productName: "Volt Marathon Runner",
      productPrice: "$124.99"
    },
    {
      id: "art-3",
      title: "Italian Calfskin Tanning: From Tuscan Tanneries to Oxford Sole",
      category: "Artisan Craftsmanship",
      readTime: "6 min read",
      author: "Matteo Rossini, Master Cobbler",
      image: "/assets/home/art-3.jpg",
      excerpt: "Discover the 40-step vegetable tanning technique that gives Angel Shoes leather its signature durability, aroma, and rich patina.",
      productId: "prod-7",
      productName: "Leather Oxford Shoe",
      productPrice: "$129.99"
    },
    {
      id: "art-4",
      title: "Breathable Ultra-Knit: Zero Drag Footwear Mechanics",
      category: "Materials Engineering",
      readTime: "3 min read",
      author: "Sarah Lin, Textile Engineer",
      image: "/assets/home/art-4.jpg",
      excerpt: "Engineered 3D knit weaves eliminate friction hotspots while ensuring maximum air permeability in summer heat.",
      productId: "prod-13",
      productName: "Mesh Running Shoe",
      productPrice: "$79.99"
    }
  ];

  // Auto-play timer for Hero Carousel
  useEffect(() => {
    if (isHeroPaused) return;
    const interval = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isHeroPaused, heroSlides.length]);

  // Auto-play timer for Shoe Articles Carousel
  useEffect(() => {
    if (isArticlePaused) return;
    const interval = setInterval(() => {
      setCurrentArticleSlide((prev) => (prev + 1) % shoeArticles.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isArticlePaused, shoeArticles.length]);

  // Helper function to extract 6 products for a category
  const getCategoryProducts = (catName: string): Product[] => {
    const active = products.filter(p => p.status === 'Active');
    const match = active.filter(p => p.category === catName);
    if (match.length >= 6) {
      return match.slice(0, 6);
    }
    const other = active.filter(p => p.category !== catName);
    return [...match, ...other].slice(0, 6);
  };

  const runningProducts = useMemo(() => getCategoryProducts('Running'), [products]);
  const casualProducts = useMemo(() => getCategoryProducts('Casual'), [products]);
  const formalProducts = useMemo(() => getCategoryProducts('Formal'), [products]);
  const sportsProducts = useMemo(() => getCategoryProducts('Sports'), [products]);

  const trendingCollections = [
    {
      title: "Performance Running",
      category: "Running",
      image: "/assets/products/prod-1.jpg"
    },
    {
      title: "Urban Casuals",
      category: "Casual",
      image: "/assets/products/prod-6.jpg"
    },
    {
      title: "Heritage Formal",
      category: "Formal",
      image: "/assets/products/prod-7.jpg"
    },
    {
      title: "Trail & Athletics",
      category: "Sports",
      image: "/assets/products/prod-2.jpg"
    }
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    }
  };

  const activeHero = heroSlides[currentHeroSlide];
  const activeArticle = shoeArticles[currentArticleSlide];

  return (
    <div className="bg-white text-zinc-900 font-sans space-y-12 pb-16">
      
      {/* FULL COVER HERO SLIDER WITH UNIFORM SIZE & CLEAR PRODUCT VISIBILITY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div 
          className="relative rounded-2xl md:rounded-3xl h-[420px] sm:h-[460px] md:h-[480px] flex flex-col justify-between p-6 sm:p-8 md:p-10 overflow-hidden shadow-2xl border border-zinc-800 transition-all duration-700 group"
          onMouseEnter={() => setIsHeroPaused(true)}
          onMouseLeave={() => setIsHeroPaused(false)}
        >
          {/* Full Cover Background Images Preloaded with Fast Fade Transition */}
          <div className="absolute inset-0 z-0 overflow-hidden bg-[#120d09]">
            {heroSlides.map((slide, idx) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  idx === currentHeroSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <img 
                  src={slide.image}
                  alt={slide.title}
                  loading={idx === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="w-full h-full object-cover object-center scale-105 group-hover:scale-110 transition-transform duration-1000 ease-out"
                  referrerPolicy="no-referrer"
                />
                {/* Left-Focused Gradient Overlay so Product Image on Right is Completely Clear & Bright */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-transparent z-10" />
              </div>
            ))}
          </div>

          {/* Top Tag & Slide Counter */}
          <div className="z-20 relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="bg-[#d09b68] text-[#1a120b] font-black text-[10px] sm:text-xs uppercase tracking-widest px-3 py-1 rounded-md inline-block shadow-lg">
                {activeHero.tag}
              </span>
            </div>

            <button
              onClick={() => setIsHeroPaused(!isHeroPaused)}
              className="p-2 bg-black/60 hover:bg-black/90 backdrop-blur-md border border-white/20 text-white rounded-full transition-colors cursor-pointer text-xs flex items-center gap-2 px-3.5 font-mono"
              title={isHeroPaused ? "Resume Auto Slide" : "Pause Auto Slide"}
            >
              {isHeroPaused ? <Play className="w-3 h-3 text-[#d09b68]" /> : <Pause className="w-3 h-3 text-[#d09b68]" />}
              <span className="text-[10px] font-bold tracking-wider">0{currentHeroSlide + 1} / 0{heroSlides.length}</span>
            </button>
          </div>

          {/* Main Content Overlay: Concise Big Headline & Single CTA Button */}
          <div className="z-20 relative my-auto max-w-xl space-y-5 text-left">
            
            <h2 className={`text-3xl sm:text-5xl lg:text-6xl ${activeHero.fontClass} leading-[1.05] text-white drop-shadow-lg`}>
              {activeHero.title.replace(activeHero.highlightWord, '')}
              <span className="text-[#d09b68] block mt-1">
                {activeHero.highlightWord}
              </span>
            </h2>

            {/* Action CTA Button */}
            <div className="pt-1">
              <button
                onClick={() => {
                  onFilterCategory(activeHero.category);
                  setCurrentPage('shop');
                }}
                className="px-7 py-3 bg-[#d09b68] hover:bg-[#e2a873] text-[#1a120b] font-black text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer shadow-xl inline-flex items-center gap-2 group"
              >
                <span>{activeHero.buttonText}</span>
                <ArrowRight className="w-4 h-4 stroke-[3] group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

          {/* Bottom Bar: Slide Navigation Controls */}
          <div className="z-20 relative pt-4 border-t border-white/20 flex items-center justify-end gap-4">
            
            {/* Slide Pagination Dots + Prev/Next Navigation */}
            <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 shrink-0">
              <div className="flex items-center gap-1.5">
                {heroSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    onClick={() => setCurrentHeroSlide(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === currentHeroSlide ? 'bg-[#d09b68] w-7' : 'bg-white/40 hover:bg-white/70 w-2'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2 ml-2">
                <button
                  onClick={() => setCurrentHeroSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
                  className="p-2 bg-black/60 hover:bg-black/90 backdrop-blur-md border border-white/20 text-white rounded-full transition-colors cursor-pointer"
                  aria-label="Previous Slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length)}
                  className="p-2 bg-black/60 hover:bg-black/90 backdrop-blur-md border border-white/20 text-white rounded-full transition-colors cursor-pointer"
                  aria-label="Next Slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* BOTTOM MOVING MARQUEE BAR (Below Main Banner) */}
      <section className="w-full bg-[#f3ede2] border-y border-[#e2d8c8] py-3.5 overflow-hidden select-none my-2 sm:my-4">
        <Marquee speed={35}>
          <div className="flex items-center shrink-0 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#281c12] pr-4">
            <span>60-Day Hassle-Free Returns</span>
            <span className="text-[#b87a43] mx-4 font-normal">✦</span>
            <span>Sustainably Sourced Materials</span>
            <span className="text-[#b87a43] mx-4 font-normal">✦</span>
            <span>4.9 ★ — 12,400+ Verified Reviews</span>
            <span className="text-[#b87a43] mx-4 font-normal">✦</span>
            <span>Carbon-Neutral Shipping</span>
            <span className="text-[#b87a43] mx-4 font-normal">✦</span>
            <span>Handcrafted Since 1994</span>
            <span className="text-[#b87a43] mx-4 font-normal">✦</span>
            <span>Italian Full-Grain Leather</span>
            <span className="text-[#b87a43] mx-4 font-normal">✦</span>
          </div>
        </Marquee>
      </section>

      {/* TRENDING COLLECTIONS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-6">
          <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
          <h3 className="text-xl sm:text-2xl font-black text-zinc-900 uppercase tracking-tight">
            Trending Collections
          </h3>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {trendingCollections.map((item, idx) => (
            <div
              key={idx}
              onClick={() => {
                onFilterCategory(item.category);
                setCurrentPage('shop');
              }}
              className="group cursor-pointer flex flex-col items-center"
            >
              <div className="w-full bg-[#F3F3F3] rounded-2xl aspect-square overflow-hidden mb-3 border border-zinc-200 group-hover:border-zinc-400 transition-all">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="font-extrabold text-xs sm:text-sm text-zinc-900 group-hover:text-amber-600 transition-colors text-center">
                {item.title}
              </h4>
            </div>
          ))}
        </div>
      </section>

      {/* NEW MOVING SECTION: INTERACTIVE SHOE ARTICLES & EXPERT STORIES SLIDER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1a120b] text-[#f7f1e5] rounded-2xl p-6 sm:p-10 border border-[#2d2015] space-y-6 shadow-xl">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#2d2015] pb-4 gap-4">
            <div>
              <span className="text-[#d09b68] font-black text-xs uppercase tracking-widest flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#d09b68]" /> Footwear Insights & Shoe Stories
              </span>
              <h3 className="text-2xl font-black uppercase tracking-tight text-white mt-1">
                Featured Shoe Technology & Craft Articles
              </h3>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentArticleSlide((prev) => (prev - 1 + shoeArticles.length) % shoeArticles.length)}
                className="p-2 bg-[#281c12] hover:bg-[#3d2a1b] text-white rounded-lg transition-colors cursor-pointer border border-[#3d2a1b]"
                title="Previous Article"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <span className="text-xs font-mono font-bold text-zinc-400 px-2">
                0{currentArticleSlide + 1} / 0{shoeArticles.length}
              </span>

              <button
                onClick={() => setCurrentArticleSlide((prev) => (prev + 1) % shoeArticles.length)}
                className="p-2 bg-[#281c12] hover:bg-[#3d2a1b] text-white rounded-lg transition-colors cursor-pointer border border-[#3d2a1b]"
                title="Next Article"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Active Article Spotlight Box */}
          <div 
            className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
            onMouseEnter={() => setIsArticlePaused(true)}
            onMouseLeave={() => setIsArticlePaused(false)}
          >
            <div className="md:col-span-5 aspect-[4/3] rounded-xl overflow-hidden border border-[#3d2a1b] bg-[#24180e]">
              <img 
                src={activeArticle.image} 
                alt={activeArticle.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="md:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="bg-[#d09b68]/20 text-[#d09b68] border border-[#d09b68]/30 px-3 py-1 rounded-full font-bold">
                  {activeArticle.category}
                </span>
                <span className="text-zinc-400 flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5 text-zinc-500" /> {activeArticle.readTime}
                </span>
              </div>

              <h4 className="text-xl sm:text-2xl font-black uppercase text-white tracking-tight leading-snug">
                {activeArticle.title}
              </h4>

              <p className="text-xs sm:text-sm text-zinc-300 font-medium leading-relaxed">
                "{activeArticle.excerpt}"
              </p>

              <p className="text-xs text-zinc-400 font-bold italic">
                By {activeArticle.author}
              </p>

              {/* Linked Product Quick Box */}
              <div className="pt-2 flex flex-wrap items-center justify-between bg-[#24180e] p-4 rounded-xl border border-[#3d2a1b] gap-4">
                <div>
                  <span className="text-[10px] text-zinc-500 uppercase font-black tracking-wider block">Featured Footwear Model</span>
                  <span className="text-xs font-black text-white">{activeArticle.productName}</span>
                  <span className="text-xs font-mono font-bold text-[#d09b68] ml-2">{activeArticle.productPrice}</span>
                </div>

                <button
                  onClick={() => onViewDetails(activeArticle.productId)}
                  className="px-4 py-2 bg-[#d09b68] hover:bg-[#e2a873] text-[#1a120b] font-black text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <span>View Model Details</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* CATEGORY 1: RUNNING COLLECTION (6 PRODUCTS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex items-end justify-between mb-6 pb-2 border-b border-zinc-200/80">
          <div>
            <span className="text-xs font-bold uppercase text-[#825838] tracking-widest block mb-1">HIGH-PERFORMANCE SPEED</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1a120b] tracking-tight">
              Running Collection
            </h3>
            <div className="w-8 h-0.5 bg-[#825838] mt-2.5"></div>
          </div>
          <button
            onClick={() => {
              onFilterCategory('Running');
              setCurrentPage('shop');
            }}
            className="px-4 py-1.5 border border-zinc-300/80 rounded-full text-xs font-semibold text-zinc-800 hover:bg-[#1a120b] hover:text-white transition-all cursor-pointer flex items-center gap-1 shadow-2xs"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {runningProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onWishlistToggle={onWishlistToggle}
              isWishlisted={wishlist.includes(product.id)}
              onQuickView={onQuickView}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </section>

      {/* CATEGORY 2: CASUAL ESSENTIALS (6 PRODUCTS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex items-end justify-between mb-6 pb-2 border-b border-zinc-200/80">
          <div>
            <span className="text-xs font-bold uppercase text-[#825838] tracking-widest block mb-1">EVERYDAY COMFORT</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1a120b] tracking-tight">
              Casual Essentials
            </h3>
            <div className="w-8 h-0.5 bg-[#825838] mt-2.5"></div>
          </div>
          <button
            onClick={() => {
              onFilterCategory('Casual');
              setCurrentPage('shop');
            }}
            className="px-4 py-1.5 border border-zinc-300/80 rounded-full text-xs font-semibold text-zinc-800 hover:bg-[#1a120b] hover:text-white transition-all cursor-pointer flex items-center gap-1 shadow-2xs"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {casualProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onWishlistToggle={onWishlistToggle}
              isWishlisted={wishlist.includes(product.id)}
              onQuickView={onQuickView}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </section>

      {/* CATEGORY 3: FORMAL & EXECUTIVE (6 PRODUCTS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex items-end justify-between mb-6 pb-2 border-b border-zinc-200/80">
          <div>
            <span className="text-xs font-bold uppercase text-[#825838] tracking-widest block mb-1">HERITAGE LEATHER</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1a120b] tracking-tight">
              Formal & Executive Edition
            </h3>
            <div className="w-8 h-0.5 bg-[#825838] mt-2.5"></div>
          </div>
          <button
            onClick={() => {
              onFilterCategory('Formal');
              setCurrentPage('shop');
            }}
            className="px-4 py-1.5 border border-zinc-300/80 rounded-full text-xs font-semibold text-zinc-800 hover:bg-[#1a120b] hover:text-white transition-all cursor-pointer flex items-center gap-1 shadow-2xs"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {formalProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onWishlistToggle={onWishlistToggle}
              isWishlisted={wishlist.includes(product.id)}
              onQuickView={onQuickView}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </section>

      {/* CATEGORY 4: SPORTS & PERFORMANCE (6 PRODUCTS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex items-end justify-between mb-6 pb-2 border-b border-zinc-200/80">
          <div>
            <span className="text-xs font-bold uppercase text-[#825838] tracking-widest block mb-1">ALL-TERRAIN & COURT</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1a120b] tracking-tight">
              Sports & Athletic Gear
            </h3>
            <div className="w-8 h-0.5 bg-[#825838] mt-2.5"></div>
          </div>
          <button
            onClick={() => {
              onFilterCategory('Sports');
              setCurrentPage('shop');
            }}
            className="px-4 py-1.5 border border-zinc-300/80 rounded-full text-xs font-semibold text-zinc-800 hover:bg-[#1a120b] hover:text-white transition-all cursor-pointer flex items-center gap-1 shadow-2xs"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {sportsProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onWishlistToggle={onWishlistToggle}
              isWishlisted={wishlist.includes(product.id)}
              onQuickView={onQuickView}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </section>

      {/* MID-PAGE PROMO RIBBON & SERVICE TILES (MATCHING USER SCREENSHOT) */}
      <section className="w-full mt-12 mb-8">
        {/* Top Saddle-Brown Foundation Ribbon */}
        <div className="bg-[#8c5e3b] text-white py-12 sm:py-14 px-6 sm:px-12 lg:px-16">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-widest text-white/70 block">
                ANGEL SHOES FOUNDATION
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Every purchase supports youth athletics
              </h3>
              <p className="text-xs sm:text-sm text-white/80 font-normal leading-relaxed pt-1">
                2% of every order goes to local athletic programs and youth sports initiatives across the US.
              </p>
            </div>

            <button
              onClick={() => setCurrentPage('shop')}
              className="px-7 py-3.5 bg-white hover:bg-[#faf8f5] text-[#8c5e3b] font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shrink-0 shadow-md hover:scale-[1.02]"
            >
              Explore the Catalog
            </button>
          </div>
        </div>

        {/* Bottom Dark Espresso 4-Grid Navigation Tiles */}
        <div className="bg-[#241a13] text-white border-t border-[#38281d]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#38281d]">
            
            <div 
              onClick={() => setCurrentPage('track')}
              className="p-6 sm:py-7 flex items-center justify-between cursor-pointer hover:bg-[#2e2119] transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#38281d] flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5 text-[#d09b68]" />
                </div>
                <div>
                  <h5 className="font-bold text-sm text-white group-hover:text-[#d09b68] transition-colors">
                    Track Your Order
                  </h5>
                  <p className="text-[11px] text-zinc-400 mt-0.5">Live shipment status & ETA</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#6e5340] group-hover:text-[#d09b68] group-hover:translate-x-1 transition-all" />
            </div>

            <div 
              onClick={() => setCurrentPage('contact')}
              className="p-6 sm:py-7 flex items-center justify-between cursor-pointer hover:bg-[#2e2119] transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#38281d] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#d09b68]" />
                </div>
                <div>
                  <h5 className="font-bold text-sm text-white group-hover:text-[#d09b68] transition-colors">
                    Find a Boutique
                  </h5>
                  <p className="text-[11px] text-zinc-400 mt-0.5">Locate nearest store hours</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#6e5340] group-hover:text-[#d09b68] group-hover:translate-x-1 transition-all" />
            </div>

            <div 
              onClick={() => setCurrentPage('profile')}
              className="p-6 sm:py-7 flex items-center justify-between cursor-pointer hover:bg-[#2e2119] transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#38281d] flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5 text-[#d09b68]" />
                </div>
                <div>
                  <h5 className="font-bold text-sm text-white group-hover:text-[#d09b68] transition-colors">
                    Angel Status Perks
                  </h5>
                  <p className="text-[11px] text-zinc-400 mt-0.5">Earn points & early drops</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#6e5340] group-hover:text-[#d09b68] group-hover:translate-x-1 transition-all" />
            </div>

            <div 
              onClick={() => setCurrentPage('contact')}
              className="p-6 sm:py-7 flex items-center justify-between cursor-pointer hover:bg-[#2e2119] transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#38281d] flex items-center justify-center shrink-0">
                  <Headphones className="w-5 h-5 text-[#d09b68]" />
                </div>
                <div>
                  <h5 className="font-bold text-sm text-white group-hover:text-[#d09b68] transition-colors">
                    24/7 Concierge
                  </h5>
                  <p className="text-[11px] text-zinc-400 mt-0.5">Expert footwear specialists</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#6e5340] group-hover:text-[#d09b68] group-hover:translate-x-1 transition-all" />
            </div>

          </div>
        </div>
      </section>

      {/* EMAIL NEWSLETTER SECTION */}
      <section className="max-w-3xl mx-auto px-4 text-center pt-6">
        <div className="space-y-3">
          <h4 className="text-xl font-black uppercase text-zinc-900">Sign Up for Emails</h4>
          <p className="text-xs text-zinc-500 font-medium">Get exclusive drop alerts, early access sales, and footwear updates directly to your inbox.</p>
          
          {newsletterSubscribed ? (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs font-bold flex items-center justify-center gap-2 max-w-md mx-auto">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> You are subscribed to Angel Shoes updates!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
              <input
                type="email"
                required
                placeholder="Email Address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 bg-white border border-zinc-300 text-zinc-900 placeholder-zinc-400 rounded-md py-2.5 px-4 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-black"
              />
              <button
                type="submit"
                className="bg-black hover:bg-zinc-800 text-white text-xs font-black uppercase tracking-wider px-6 py-2.5 rounded-md transition-all cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

    </div>
  );
}
