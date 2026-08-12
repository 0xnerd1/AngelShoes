import React, { useState } from 'react';
import { Product, Review } from '../../types';
import { ArrowLeft, Star, Heart, ShoppingBag, MessageSquare, List, Sparkles, Home, ChevronRight } from 'lucide-react';
import ProductCard from '../ProductCard';

interface ProductDetailViewProps {
  productId: string;
  products: Product[];
  onAddToCart: (productId: string, size: number, color: string, quantity: number) => void;
  onWishlistToggle: (productId: string) => void;
  wishlist: string[];
  onQuickView: (product: Product) => void;
  onViewDetails: (productId: string) => void;
  setCurrentPage: (page: string) => void;
  onAddReview: (productId: string, review: Review) => void;
  onSelectCategory?: (category: string) => void;
}

export default function ProductDetailView({
  productId,
  products,
  onAddToCart,
  onWishlistToggle,
  wishlist,
  onQuickView,
  onViewDetails,
  setCurrentPage,
  onAddReview,
  onSelectCategory
}: ProductDetailViewProps) {
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="bg-[#faf8f5] text-zinc-900 min-h-screen py-20 text-center">
        <h3 className="text-2xl font-extrabold uppercase tracking-tight text-[#1a120b]">Shoe Not Found</h3>
        <button
          onClick={() => setCurrentPage('shop')}
          className="mt-4 bg-[#825838] hover:bg-[#6e472a] text-white px-6 py-2.5 text-xs font-bold uppercase rounded-lg cursor-pointer"
        >
          Back To Shop
        </button>
      </div>
    );
  }

  // Related products
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id && p.status === 'Active')
    .slice(0, 4);

  // Detail Tab state
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');

  // Interactive selectors
  const [selectedSize, setSelectedSize] = useState<number>(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]);
  const [quantity, setQuantity] = useState<number>(1);

  // New review form
  const [reviewerName, setReviewerName] = useState('');
  const [ratingInput, setRatingInput] = useState(5);
  const [commentInput, setCommentInput] = useState('');

  const isOutOfStock = product.stockQuantity === 0;

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName || !commentInput) return;

    const newReview: Review = {
      id: 'rev-' + Date.now(),
      userName: reviewerName,
      rating: ratingInput,
      comment: commentInput,
      date: new Date().toISOString().split('T')[0]
    };

    onAddReview(product.id, newReview);
    setReviewerName('');
    setCommentInput('');
    setRatingInput(5);
  };

  const handleAddToCart = () => {
    onAddToCart(product.id, selectedSize, selectedColor, quantity);
  };

  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="bg-[#faf8f5] text-zinc-900 font-sans min-h-screen py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <button
          onClick={() => setCurrentPage('shop')}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-600 mb-6 hover:text-black cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Shop Collection
        </button>

        {/* Main product showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-6 sm:p-10 rounded-2xl border border-zinc-200 shadow-sm mb-12">
          
          {/* Left: Interactive display */}
          <div className="flex flex-col items-center">
            <div className="w-full bg-[#F4F4F4] aspect-square rounded-2xl flex items-center justify-center relative select-none border border-zinc-200 overflow-hidden">
              {product.imageUrl && (product.imageUrl.startsWith('http') || product.imageUrl.includes('/')) ? (
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-full object-cover object-center animate-fade-in absolute inset-0"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent && !parent.querySelector('.img-fallback-emoji')) {
                      const fallback = document.createElement('div');
                      fallback.className = "text-[120px] sm:text-[160px] animate-fade-in img-fallback-emoji select-none";
                      fallback.innerHTML = '👟';
                      parent.appendChild(fallback);
                    }
                  }}
                />
              ) : (
                <div className="text-[120px] sm:text-[160px] animate-fade-in select-none">
                  👟
                </div>
              )}

              <div className="absolute top-4 left-4 flex gap-2 z-10">
                {isOutOfStock && (
                  <span className="bg-rose-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded shadow-sm">
                    Out Of Stock
                  </span>
                )}
                {product.stockQuantity > 0 && product.stockQuantity <= 5 && (
                  <span className="bg-amber-500 text-black text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded shadow-sm">
                    Low Stock ({product.stockQuantity})
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right: Detailed parameters selection */}
          <div className="flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black uppercase tracking-widest text-amber-600">
                  {product.category} Footwear
                </span>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-black text-zinc-900">
                    {product.rating.toFixed(1)} <span className="text-zinc-500 font-medium">({product.reviews.length} reviews)</span>
                  </span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl font-normal text-zinc-900 tracking-tight uppercase leading-none">
                {product.name}
              </h1>

              <div className="text-2xl sm:text-3xl font-normal font-sans text-zinc-900 mt-3">
                ${product.price.toFixed(2)}
              </div>

              <div className="mt-6 space-y-4">
                {/* Product feature card */}
                <div className="bg-zinc-50 border-l-4 border-black p-3.5 text-xs leading-relaxed text-zinc-700 font-medium rounded-r-lg">
                  <span className="font-black text-black">Angel Comfort Tech:</span> Engineered multi-density structural cushion, reinforced heel counter, and orthotic footbed integration.
                </div>

                {/* Sizes Selection */}
                <div>
                  <span className="block text-[11px] font-black uppercase tracking-wider text-zinc-500 mb-2">
                    Select Size: {selectedSize}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        disabled={isOutOfStock}
                        className={`w-11 h-11 rounded-lg border text-xs font-black transition-all cursor-pointer ${
                          selectedSize === size
                            ? 'bg-black text-white border-black'
                            : 'bg-white text-zinc-800 border-zinc-200 hover:border-black'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Colors Selection */}
                <div>
                  <span className="block text-[11px] font-black uppercase tracking-wider text-zinc-500 mb-2">
                    Select Accent: {selectedColor}
                  </span>
                  <div className="flex gap-2.5">
                    {product.colors.map((color) => {
                      let swatchStyle = 'bg-black';
                      if (color === 'White') swatchStyle = 'bg-white border border-zinc-300';
                      if (color === 'Brown') swatchStyle = 'bg-amber-800';
                      if (color === 'Red') swatchStyle = 'bg-red-600';
                      if (color === 'Blue') swatchStyle = 'bg-blue-600';
                      if (color === 'Grey') swatchStyle = 'bg-zinc-400';
                      if (color === 'Green') swatchStyle = 'bg-emerald-700';
                      if (color === 'Navy') swatchStyle = 'bg-blue-950';

                      return (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          disabled={isOutOfStock}
                          title={color}
                          className={`w-7 h-7 rounded-full cursor-pointer transition-transform duration-300 ${swatchStyle} ${
                            selectedColor === color
                              ? 'scale-110 ring-2 ring-black ring-offset-2'
                              : 'hover:scale-105'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Quantity selector */}
                {!isOutOfStock && (
                  <div>
                    <span className="block text-[11px] font-black uppercase tracking-wider text-zinc-500 mb-2">
                      Order Quantity
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-9 h-9 rounded-lg border border-zinc-300 flex items-center justify-center hover:bg-zinc-100 cursor-pointer text-xs font-black"
                      >
                        -
                      </button>
                      <span className="w-10 text-center text-xs font-black text-zinc-900">{quantity}</span>
                      <button
                        onClick={() => setQuantity(Math.min(10, Math.min(product.stockQuantity, quantity + 1)))}
                        className="w-9 h-9 rounded-lg border border-zinc-300 flex items-center justify-center hover:bg-zinc-100 cursor-pointer text-xs font-black"
                      >
                        +
                      </button>
                      <span className="text-[10px] text-zinc-500 font-bold ml-2">
                        ({product.stockQuantity} in stock)
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-3 pt-6 border-t border-zinc-200">
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-md transition-all cursor-pointer ${
                  isOutOfStock
                    ? 'bg-zinc-200 text-zinc-400 cursor-not-allowed'
                    : 'bg-black hover:bg-[#FFCC00] text-white hover:text-black'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                Add To Bag
              </button>
              <button
                onClick={() => onWishlistToggle(product.id)}
                className="p-3.5 border border-zinc-300 rounded-xl text-zinc-800 hover:bg-zinc-100 transition-colors cursor-pointer"
                title="Add to Wishlist"
              >
                <Heart className="w-5 h-5" fill={isWishlisted ? '#EF4444' : 'none'} color={isWishlisted ? '#EF4444' : '#18181B'} />
              </button>
            </div>
          </div>

        </div>

        {/* Tabs segment: Description, Specifications, Reviews */}
        <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm mb-16">
          
          {/* Tab Headers */}
          <div className="flex border-b border-zinc-200 bg-zinc-50">
            <button
              onClick={() => setActiveTab('desc')}
              className={`px-6 py-4 text-xs font-black uppercase tracking-wider flex items-center gap-2 border-b-2 cursor-pointer transition-all ${
                activeTab === 'desc'
                  ? 'border-black text-black bg-white'
                  : 'border-transparent text-zinc-500 hover:text-black'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Description
            </button>
            <button
              onClick={() => setActiveTab('specs')}
              className={`px-6 py-4 text-xs font-black uppercase tracking-wider flex items-center gap-2 border-b-2 cursor-pointer transition-all ${
                activeTab === 'specs'
                  ? 'border-black text-black bg-white'
                  : 'border-transparent text-zinc-500 hover:text-black'
              }`}
            >
              <List className="w-4 h-4" />
              Specifications
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-6 py-4 text-xs font-black uppercase tracking-wider flex items-center gap-2 border-b-2 cursor-pointer transition-all ${
                activeTab === 'reviews'
                  ? 'border-black text-black bg-white'
                  : 'border-transparent text-zinc-500 hover:text-black'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              Reviews ({product.reviews.length})
            </button>
          </div>

          {/* Tab Panels */}
          <div className="p-8 text-xs leading-relaxed text-zinc-700">
            
            {activeTab === 'desc' && (
              <div className="space-y-4 max-w-3xl">
                <h4 className="text-lg font-black text-zinc-900 uppercase tracking-tight">Experience Comfort & Precision</h4>
                <p className="font-medium text-xs leading-relaxed">{product.description}</p>
                <p className="font-medium text-xs leading-relaxed">Each pair of Angel Shoes incorporates our structural signature. The leather uppers are manually adjusted onto custom lasts, guaranteeing a relaxed toe-box environment while securing the mid-foot. Perfect for prolonged standing, active days, and sleek daily wear.</p>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="max-w-2xl">
                <h4 className="text-lg font-black text-zinc-900 uppercase tracking-tight mb-4">Product Specifications</h4>
                <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200 font-medium">
                  <div className="grid grid-cols-2 py-3">
                    <span className="font-black text-zinc-900">Category</span>
                    <span>{product.category} Footwear</span>
                  </div>
                  <div className="grid grid-cols-2 py-3">
                    <span className="font-black text-zinc-900">Materials</span>
                    <span>Full-grain Calfskin, Natural Suede, EVA Cushion Core</span>
                  </div>
                  <div className="grid grid-cols-2 py-3">
                    <span className="font-black text-zinc-900">Arch Layout</span>
                    <span>Orthopedic grade arch support with supportive core</span>
                  </div>
                  <div className="grid grid-cols-2 py-3">
                    <span className="font-black text-zinc-900">Sizes Available</span>
                    <span>US Men's {product.sizes.join(', ')}</span>
                  </div>
                  <div className="grid grid-cols-2 py-3">
                    <span className="font-black text-zinc-900">Weight</span>
                    <span>approx. 340g (varies slightly by size)</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                
                {/* Existing Reviews */}
                <div className="lg:col-span-2 space-y-6">
                  <h4 className="text-lg font-black text-zinc-900 uppercase tracking-tight mb-2">Customer Feedback</h4>
                  {product.reviews.length === 0 ? (
                    <p className="italic text-zinc-400 font-medium">Be the first to review this footwear!</p>
                  ) : (
                    <div className="space-y-4">
                      {product.reviews.map((rev) => (
                        <div key={rev.id} className="bg-zinc-50 p-4 rounded-xl border border-zinc-200 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-black text-zinc-900 text-xs">{rev.userName}</span>
                            <span className="text-[10px] text-zinc-400 font-bold">{rev.date}</span>
                          </div>
                          <div className="flex items-center gap-0.5 text-amber-400">
                            {Array.from({ length: 5 }, (_, i) => (
                              <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'text-zinc-200'}`} />
                            ))}
                          </div>
                          <p className="text-xs text-zinc-700 leading-relaxed font-medium">{rev.comment}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Leave a review form */}
                <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-200">
                  <h4 className="text-sm font-black text-zinc-900 uppercase tracking-tight mb-4">Write a Review</h4>
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-500 mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        value={reviewerName}
                        onChange={(e) => setReviewerName(e.target.value)}
                        placeholder="e.g. Hassan Khan"
                        className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-xs font-semibold focus:ring-1 focus:ring-black focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-500 mb-1">Comfort Rating</label>
                      <div className="flex gap-1.5 text-amber-400">
                        {[1, 2, 3, 4, 5].map((starVal) => (
                          <button
                            key={starVal}
                            type="button"
                            onClick={() => setRatingInput(starVal)}
                            className="hover:scale-110 transition-transform cursor-pointer"
                          >
                            <Star className={`w-5 h-5 ${starVal <= ratingInput ? 'fill-current' : 'text-zinc-200'}`} />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-500 mb-1">Feedback Comment</label>
                      <textarea
                        required
                        rows={3}
                        value={commentInput}
                        onChange={(e) => setCommentInput(e.target.value)}
                        placeholder="Describe your experience with this shoe..."
                        className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-xs font-semibold focus:ring-1 focus:ring-black focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-black text-white hover:bg-zinc-800 text-xs font-black uppercase tracking-wider py-2.5 rounded-lg shadow-sm transition-all cursor-pointer"
                    >
                      Submit Review
                    </button>
                  </form>
                </div>

              </div>
            )}

          </div>

        </div>

        {/* Related Products block */}
        {relatedProducts.length > 0 && (
          <div>
            <h3 className="text-xl font-black text-zinc-900 border-b border-zinc-200 pb-4 mb-8 uppercase tracking-tight">
              You Might Also Like
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAddToCart={(id, sz, col) => onAddToCart(id, sz, col, 1)}
                  onWishlistToggle={onWishlistToggle}
                  isWishlisted={wishlist.includes(p.id)}
                  onQuickView={onQuickView}
                  onViewDetails={onViewDetails}
                />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
