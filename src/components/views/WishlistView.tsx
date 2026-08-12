import React from 'react';
import { Product } from '../../types';
import ProductCard from '../ProductCard';
import { Heart } from 'lucide-react';

interface WishlistViewProps {
  wishlist: string[];
  products: Product[];
  onAddToCart: (productId: string, size: number, color: string) => void;
  onWishlistToggle: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onViewDetails: (productId: string) => void;
  setCurrentPage: (page: string) => void;
}

export default function WishlistView({
  wishlist,
  products,
  onAddToCart,
  onWishlistToggle,
  onQuickView,
  onViewDetails,
  setCurrentPage
}: WishlistViewProps) {
  // Filter bookmarked products
  const bookmarkedProducts = products.filter((p) => wishlist.includes(p.id) && p.status === 'Active');

  if (bookmarkedProducts.length === 0) {
    return (
      <div className="bg-[#faf8f5] text-zinc-900 min-h-screen py-20 text-center flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-4 text-rose-500 border border-rose-100 shadow-xs">
          <Heart className="w-8 h-8 fill-rose-500" />
        </div>
        <h3 className="text-2xl font-extrabold uppercase tracking-tight text-[#1a120b]">Your Wishlist is Empty</h3>
        <p className="text-xs text-zinc-500 max-w-sm mx-auto mt-2 leading-relaxed font-medium">
          Keep track of styles you adore. Click the heart icon on any shoe to save it here!
        </p>
        <button
          onClick={() => setCurrentPage('shop')}
          className="mt-6 bg-[#825838] hover:bg-[#6e472a] text-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest transition-colors rounded-xl cursor-pointer shadow-md"
        >
          Explore Collection
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#faf8f5] text-zinc-900 font-sans min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="border-b border-zinc-200/80 pb-6 mb-8 flex items-center justify-between">
          <div>
            <span className="text-[#825838] font-bold text-xs uppercase tracking-widest block">Saved Favorites</span>
            <h2 className="text-3xl font-extrabold text-[#1a120b] uppercase tracking-tight">Your Wishlist ({bookmarkedProducts.length})</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-6">
          {bookmarkedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onWishlistToggle={onWishlistToggle}
              isWishlisted={true}
              onQuickView={onQuickView}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
