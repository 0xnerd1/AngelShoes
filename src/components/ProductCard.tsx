import React from 'react';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onAddToCart: (productId: string, size: number, color: string) => void;
  onWishlistToggle: (productId: string) => void;
  isWishlisted: boolean;
  onQuickView: (product: Product) => void;
  onViewDetails: (productId: string) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  onWishlistToggle,
  isWishlisted,
  onQuickView,
  onViewDetails
}: ProductCardProps) {
  const isOutOfStock = product.stockQuantity === 0;
  const isLowStock = product.stockQuantity > 0 && product.stockQuantity <= 5;
  const originalPrice = (product.price * 1.22).toFixed(2);

  return (
    <div className="group bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-zinc-200/90 hover:border-[#d09b68]/60 hover:shadow-lg transition-all duration-300 flex flex-col h-full relative">
      
      {/* Top badges */}
      <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 z-10 flex flex-col gap-1">
        {isOutOfStock ? (
          <span className="bg-rose-700 text-white text-[8px] sm:text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-xs shadow-2xs">
            Out Of Stock
          </span>
        ) : isLowStock ? (
          <span className="bg-[#281c12] text-[#d09b68] text-[8px] sm:text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-xs shadow-2xs">
            Low ({product.stockQuantity})
          </span>
        ) : product.price > 120 ? (
          <span className="bg-[#825838] text-white text-[8px] sm:text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-xs shadow-2xs">
            PREMIUM
          </span>
        ) : (
          <span className="bg-[#f3ede2] text-[#825838] text-[8px] sm:text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-xs shadow-2xs">
            TRENDING
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onWishlistToggle(product.id);
        }}
        className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 z-10 p-1.5 sm:p-2 bg-white/95 hover:bg-white rounded-full text-zinc-700 shadow-2xs hover:scale-110 transition-transform cursor-pointer border border-zinc-200/60"
        title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
      >
        <Heart className="w-3 h-3 sm:w-3.5 sm:h-3.5" fill={isWishlisted ? "#EF4444" : "none"} color={isWishlisted ? "#EF4444" : "#1a120b"} />
      </button>

      {/* Product Image Stage */}
      <div 
        onClick={() => onViewDetails(product.id)}
        className="relative bg-[#f7f5f0] aspect-square flex items-center justify-center cursor-pointer overflow-hidden group-hover:bg-[#f2eee6] transition-colors duration-300"
      >
        {product.imageUrl && (product.imageUrl.startsWith('http') || product.imageUrl.includes('/')) ? (
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              const parent = e.currentTarget.parentElement;
              if (parent && !parent.querySelector('.img-fallback-emoji')) {
                const fallback = document.createElement('div');
                fallback.className = "text-5xl sm:text-6xl select-none transform group-hover:scale-110 transition-transform duration-500 ease-out img-fallback-emoji";
                fallback.innerHTML = '👟';
                parent.appendChild(fallback);
              }
            }}
          />
        ) : (
          <div className="text-5xl sm:text-6xl select-none transform group-hover:scale-110 transition-transform duration-500 ease-out">
            👟
          </div>
        )}

        {/* Quick Action Overlay (Hidden on touch devices, hover on desktop) */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:flex items-center justify-center gap-2 p-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="p-2.5 bg-white text-black hover:bg-[#825838] hover:text-white rounded-full shadow-md transition-all cursor-pointer transform translate-y-2 group-hover:translate-y-0"
            title="Quick Preview"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(product.id);
            }}
            className="px-3 py-2 bg-[#1a120b] hover:bg-[#825838] text-white text-[10px] font-bold uppercase tracking-wider rounded-md shadow-md transition-all cursor-pointer transform translate-y-2 group-hover:translate-y-0"
          >
            View Details
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-2.5 sm:p-4 flex-1 flex flex-col justify-between bg-white text-zinc-900">
        <div>
          <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-zinc-400 font-medium mb-1">
            <span>{product.colors.length} {product.colors.length === 1 ? 'color' : 'colors'}</span>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[#825838] text-[#825838]" />
              <span className="font-normal text-zinc-800 text-[11px] sm:text-xs">{product.rating.toFixed(1)}</span>
            </div>
          </div>

          <h4 
            onClick={() => onViewDetails(product.id)}
            className="font-sans text-xs sm:text-sm font-medium text-[#1a120b] hover:text-[#825838] transition-colors cursor-pointer line-clamp-1 mb-0.5"
            title={product.name}
          >
            {product.name}
          </h4>

          <p className="text-[10px] sm:text-[11px] text-zinc-400 line-clamp-1 mb-2 font-normal">
            {product.category} Footwear
          </p>
        </div>

        <div>
          {/* Price & Add to Bag */}
          <div className="flex items-center justify-between gap-1 pt-2 sm:pt-2.5 border-t border-zinc-100">
            <div className="flex flex-col">
              <span className="font-sans text-xs sm:text-base font-medium text-[#1a120b]">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-[9px] sm:text-[10px] text-zinc-400 line-through font-normal -mt-0.5">
                ${originalPrice}
              </span>
            </div>

            <button
              onClick={() => onAddToCart(product.id, product.sizes[0], product.colors[0])}
              disabled={isOutOfStock}
              className={`flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg text-[10px] sm:text-xs font-normal uppercase tracking-wider transition-all cursor-pointer ${
                isOutOfStock
                  ? 'bg-zinc-200 text-zinc-400 cursor-not-allowed'
                  : 'bg-[#825838] hover:bg-[#6c482c] text-white shadow-2xs hover:scale-[1.02]'
              }`}
            >
              <ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[2.2]" />
              <span>ADD</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
