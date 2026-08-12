import React, { useState, useMemo } from 'react';
import { Product } from '../../types';
import ProductCard from '../ProductCard';
import SortDropdown from '../SortDropdown';
import { SlidersHorizontal, Search, RotateCcw, ChevronLeft, ChevronRight, Home } from 'lucide-react';

const DISPLAY_CATEGORIES = [
  { key: 'All', label: 'All Footwear' },
  { key: 'Formal', label: 'Royal & Formal' },
  { key: 'Running', label: 'Running & Jogging' },
  { key: 'Casual', label: 'Casual' },
  { key: 'Sports', label: 'Sports & Athletics' },
  { key: 'Walking', label: 'Walking & Comfort' },
  { key: 'Boots', label: 'Boots & Heritage' },
  { key: 'Loafers', label: 'Loafers & Slip-ons' },
  { key: 'Sandals', label: 'Sandals & Slides' }
];

interface ShopViewProps {
  products: Product[];
  onAddToCart: (productId: string, size: number, color: string) => void;
  onWishlistToggle: (productId: string) => void;
  wishlist: string[];
  onQuickView: (product: Product) => void;
  onViewDetails: (productId: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  setCurrentPage?: (page: string) => void;
}

export default function ShopView({
  products,
  onAddToCart,
  onWishlistToggle,
  wishlist,
  onQuickView,
  onViewDetails,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  setCurrentPage
}: ShopViewProps) {
  // Local filter states
  const [selectedSizes, setSelectedSizes] = useState<number[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(250);
  const [sortOption, setSortOption] = useState<string>('featured');
  const [currentPageNum, setCurrentPageNum] = useState<number>(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  const sizesOptions = [6, 7, 8, 9, 10, 11, 12];
  const colorsOptions = ['Black', 'White', 'Brown', 'Red', 'Blue', 'Grey', 'Green', 'Navy'];
  const categoriesList = ['All', 'Running', 'Casual', 'Formal', 'Sports', 'Walking', 'Boots', 'Loafers', 'Sandals'];

  const itemsPerPage = 12;

  const handleSizeToggle = (size: number) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(selectedSizes.filter(s => s !== size));
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
    setCurrentPageNum(1);
  };

  const handleColorToggle = (color: string) => {
    if (selectedColors.includes(color)) {
      setSelectedColors(selectedColors.filter(c => c !== color));
    } else {
      setSelectedColors([...selectedColors, color]);
    }
    setCurrentPageNum(1);
  };

  const handleResetFilters = () => {
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedCategory('All');
    setSearchQuery('');
    setMaxPrice(250);
    setSortOption('featured');
    setCurrentPageNum(1);
  };

  // Filter and Sort calculation
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // Status filter
        if (product.status !== 'Active') return false;

        // Search match
        if (searchQuery) {
          const normQuery = searchQuery.toLowerCase();
          const matchesName = product.name.toLowerCase().includes(normQuery);
          const matchesDesc = product.description.toLowerCase().includes(normQuery);
          const matchesCat = product.category.toLowerCase().includes(normQuery);
          if (!matchesName && !matchesDesc && !matchesCat) return false;
        }

        // Category match
        if (selectedCategory && selectedCategory !== 'All') {
          if (product.category !== selectedCategory) return false;
        }

        // Sizes match
        if (selectedSizes.length > 0) {
          const hasSize = product.sizes.some(s => selectedSizes.includes(s));
          if (!hasSize) return false;
        }

        // Colors match
        if (selectedColors.length > 0) {
          const hasColor = product.colors.some(c => selectedColors.includes(c));
          if (!hasColor) return false;
        }

        // Price match
        if (product.price > maxPrice) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortOption === 'low-to-high') return a.price - b.price;
        if (sortOption === 'high-to-low') return b.price - a.price;
        if (sortOption === 'name-a-z') return a.name.localeCompare(b.name);
        if (sortOption === 'name-z-a') return b.name.localeCompare(a.name);
        return b.rating - a.rating;
      });
  }, [products, searchQuery, selectedCategory, selectedSizes, selectedColors, maxPrice, sortOption]);

  // Paginated chunk
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPageNum - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPageNum]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  return (
    <div className="bg-[#faf8f5] text-zinc-900 font-sans min-h-screen py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="border-b border-zinc-200/80 pb-4 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2 mb-4">
            <div>
              <span className="text-[#825838] font-bold text-[11px] uppercase tracking-widest block">Collection</span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1a120b] tracking-tight">
                {selectedCategory === 'All' ? 'Shop All Footwear' : `${DISPLAY_CATEGORIES.find(c => c.key === selectedCategory)?.label || selectedCategory}`}
              </h1>
            </div>
            <p className="text-xs text-zinc-500 font-medium">
              Showing <span className="text-[#1a120b] font-semibold">{filteredProducts.length}</span> models
            </p>
          </div>

          {/* Clean Minimal Category Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
            {DISPLAY_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => { setSelectedCategory(cat.key); setCurrentPageNum(1); }}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer border shrink-0 ${
                    isActive
                      ? 'bg-[#1a120b] text-white border-[#1a120b] font-semibold shadow-2xs'
                      : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-300 hover:text-zinc-900'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Filter Toggle & Sort Header */}
        <div className="lg:hidden mb-6 bg-zinc-50 border border-zinc-200 rounded-xl p-3 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              className="flex items-center gap-2 px-3.5 py-2 bg-black text-white text-xs font-black uppercase tracking-wider rounded-lg shadow-xs cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#FFCC00]" />
              <span>{isMobileFilterOpen ? 'Hide Filters' : 'Filter Options'}</span>
              {(selectedSizes.length > 0 || selectedColors.length > 0 || maxPrice < 250 || searchQuery) && (
                <span className="w-2 h-2 rounded-full bg-[#FFCC00]" />
              )}
            </button>

            <button
              onClick={handleResetFilters}
              className="text-[10px] uppercase tracking-widest text-zinc-500 hover:text-black font-extrabold flex items-center gap-1 cursor-pointer py-2 px-2"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-[11px] text-zinc-500 font-black uppercase tracking-wider whitespace-nowrap">
              Sort:
            </label>
            <SortDropdown
              value={sortOption}
              onChange={(val) => { setSortOption(val); setCurrentPageNum(1); }}
              className="w-full sm:w-auto"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* SIDEBAR FILTERS (Desktop persistent, Mobile toggleable) */}
          <div className={`space-y-6 lg:border-r lg:border-zinc-200 lg:pr-8 ${isMobileFilterOpen ? 'block bg-zinc-50/50 p-4 rounded-xl border border-zinc-200 mb-6 lg:bg-transparent lg:p-0 lg:border-0 lg:mb-0' : 'hidden lg:block'}`}>
            <div className="hidden lg:flex items-center justify-between pb-3 border-b border-zinc-200">
              <h3 className="text-xs font-black uppercase tracking-wider text-zinc-900 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-black" />
                Filter Options
              </h3>
              <button
                onClick={handleResetFilters}
                className="text-[10px] uppercase tracking-widest text-zinc-500 hover:text-black font-extrabold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>

            {/* Search bar inside filters */}
            <div>
              <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-500 mb-2">
                Search Catalog
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Name, category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white lg:bg-zinc-50 border border-zinc-200 rounded-lg py-2.5 pl-3.5 pr-9 text-xs font-semibold text-zinc-900 focus:outline-none focus:ring-1 focus:ring-black"
                />
                <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              </div>
            </div>

            {/* Sizes filter */}
            <div>
              <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-500 mb-2">
                Size (US)
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {sizesOptions.map((size) => (
                  <button
                    key={size}
                    onClick={() => handleSizeToggle(size)}
                    className={`py-2 rounded-lg border text-xs font-extrabold transition-all cursor-pointer ${
                      selectedSizes.includes(size)
                        ? 'bg-black text-white border-black font-black'
                        : 'bg-white text-zinc-800 border-zinc-200 hover:border-zinc-900'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Colors filter */}
            <div>
              <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-500 mb-2">
                Color Accent
              </label>
              <div className="flex flex-wrap gap-2">
                {colorsOptions.map((color) => {
                  const isSelected = selectedColors.includes(color);
                  let swatchClass = 'bg-black';
                  if (color === 'White') swatchClass = 'bg-white border border-zinc-300';
                  if (color === 'Brown') swatchClass = 'bg-amber-800';
                  if (color === 'Red') swatchClass = 'bg-red-600';
                  if (color === 'Blue') swatchClass = 'bg-blue-600';
                  if (color === 'Grey') swatchClass = 'bg-zinc-400';
                  if (color === 'Green') swatchClass = 'bg-emerald-700';
                  if (color === 'Navy') swatchClass = 'bg-blue-950';

                  return (
                    <button
                      key={color}
                      onClick={() => handleColorToggle(color)}
                      title={color}
                      className={`h-7 w-7 rounded-full flex items-center justify-center cursor-pointer transition-transform relative ${swatchClass} ${
                        isSelected ? 'scale-110 ring-2 ring-black ring-offset-1' : 'hover:scale-105'
                      }`}
                    >
                      {isSelected && <span className={`text-[9px] font-black ${color === 'White' ? 'text-black' : 'text-white'}`}>✓</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Range Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-[11px] font-black uppercase tracking-wider text-zinc-500">
                  Max Price
                </label>
                <span className="text-xs font-black font-mono text-zinc-900">
                  ${maxPrice}
                </span>
              </div>
              <input
                type="range"
                min="30"
                max="250"
                step="5"
                value={maxPrice}
                onChange={(e) => { setMaxPrice(Number(e.target.value)); setCurrentPageNum(1); }}
                className="w-full accent-black cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-zinc-400 font-extrabold mt-1">
                <span>$30</span>
                <span>$140</span>
                <span>$250</span>
              </div>
            </div>

          </div>

          {/* MAIN STORE AREA */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Top Sort Bar (Desktop Only) */}
            <div className="hidden lg:flex justify-between items-center bg-zinc-50 p-4 border border-zinc-200 rounded-xl shadow-2xs">
              <span className="text-xs text-zinc-600 font-semibold">
                Showing <span className="text-zinc-900 font-black">{filteredProducts.length === 0 ? 0 : (currentPageNum - 1) * itemsPerPage + 1}</span> to{' '}
                <span className="text-zinc-900 font-black">
                  {Math.min(currentPageNum * itemsPerPage, filteredProducts.length)}
                </span>{' '}
                of <span className="text-zinc-900 font-black">{filteredProducts.length}</span> models
              </span>

              <div className="flex items-center gap-2">
                <label className="text-xs text-zinc-500 font-black uppercase tracking-wider">
                  Sort By:
                </label>
                <SortDropdown
                  value={sortOption}
                  onChange={(val) => { setSortOption(val); setCurrentPageNum(1); }}
                />
              </div>
            </div>

            {/* Product Grid (2 columns on mobile!) */}
            {paginatedProducts.length === 0 ? (
              <div className="text-center py-16 bg-zinc-50 border border-zinc-200 rounded-2xl p-6">
                <span className="text-4xl block mb-3 select-none">👟</span>
                <h3 className="font-sans text-lg font-black text-zinc-900 uppercase">No Footwear Found</h3>
                <p className="text-xs text-zinc-500 mt-2 max-w-sm mx-auto font-medium">
                  Try widening your price range, choosing fewer size filters, or clearing search terms.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="mt-5 bg-black text-white px-5 py-2.5 text-xs font-black uppercase tracking-wider hover:bg-zinc-800 rounded-xl cursor-pointer transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-3.5 sm:gap-6">
                {paginatedProducts.map((product) => (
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
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-6 border-t border-zinc-200">
                <button
                  onClick={() => setCurrentPageNum(Math.max(1, currentPageNum - 1))}
                  disabled={currentPageNum === 1}
                  className="p-2 border border-zinc-300 rounded-lg hover:bg-zinc-100 disabled:opacity-30 disabled:hover:bg-transparent text-zinc-900 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPageNum(pageNum)}
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-xs font-black transition-colors cursor-pointer ${
                      currentPageNum === pageNum
                        ? 'bg-black text-white'
                        : 'border border-zinc-200 text-zinc-800 hover:border-black'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPageNum(Math.min(totalPages, currentPageNum + 1))}
                  disabled={currentPageNum === totalPages}
                  className="p-2 border border-zinc-300 rounded-lg hover:bg-zinc-100 disabled:opacity-30 disabled:hover:bg-transparent text-zinc-900 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
