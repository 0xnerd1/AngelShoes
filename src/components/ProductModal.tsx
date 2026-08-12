import React, { useState } from 'react';
import { X, Star, Heart, ShoppingCart, ShieldCheck } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (productId: string, size: number, color: string, quantity: number) => void;
  onWishlistToggle: (productId: string) => void;
  isWishlisted: boolean;
}

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
  onWishlistToggle,
  isWishlisted
}: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<number>(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]);
  const [quantity, setQuantity] = useState<number>(1);

  const isOutOfStock = product.stockQuantity === 0;

  const handleAddToCart = () => {
    onAddToCart(product.id, selectedSize, selectedColor, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full relative overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-none">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/90 hover:bg-[#8B4513] hover:text-white rounded-full text-[#2C1810] shadow-sm transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Visual Container */}
        <div className="md:w-1/2 bg-slate-100 flex items-center justify-center p-4 min-h-64 relative overflow-hidden">
          {product.imageUrl.startsWith('http') || product.imageUrl.includes('/') ? (
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              className="w-full h-full object-cover object-center absolute inset-0"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const parent = e.currentTarget.parentElement;
                if (parent && !parent.querySelector('.img-fallback-emoji')) {
                  const fallback = document.createElement('div');
                  fallback.className = "text-9xl transform select-none img-fallback-emoji";
                  fallback.innerHTML = '👟';
                  parent.appendChild(fallback);
                }
              }}
            />
          ) : (
            <div className="text-9xl transform select-none">
              {product.imageUrl && product.imageUrl.trim().length < 10 ? product.imageUrl : '👟'}
            </div>
          )}
          {isOutOfStock && (
            <div className="absolute top-4 left-4 bg-red-700 text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-sm">
              Out of Stock
            </div>
          )}
        </div>

        {/* Product Selection Form */}
        <div className="md:w-1/2 p-6 md:p-8 overflow-y-auto max-h-[50vh] md:max-h-[80vh] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#8B4513]">
                {product.category}
              </span>
              <div className="flex items-center gap-1 text-[#D4AF37]">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-xs font-bold text-[#2C1810]">{product.rating.toFixed(1)} / 5</span>
              </div>
            </div>

            <h3 className="font-sans text-2xl font-normal text-[#2C1810] leading-tight mb-2">
              {product.name}
            </h3>

            <p className="font-sans text-xl font-normal text-zinc-900 mb-4">
              ${product.price.toFixed(2)}
            </p>

            <p className="text-xs text-[#2C1810]/70 leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mb-4">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#2C1810]/60 mb-2">
                Select Size: {selectedSize}
              </span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    disabled={isOutOfStock}
                    onClick={() => setSelectedSize(size)}
                    className={`w-10 h-10 rounded border text-xs font-bold transition-all cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#8B4513] text-white border-[#8B4513]'
                        : 'bg-white text-[#2C1810] border-gray-200 hover:border-[#8B4513]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Swatch Selector */}
            <div className="mb-6">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#2C1810]/60 mb-2">
                Select Color: {selectedColor}
              </span>
              <div className="flex gap-2">
                {product.colors.map((color) => {
                  let swatchColor = 'bg-black';
                  if (color === 'White') swatchColor = 'bg-white border border-gray-300';
                  if (color === 'Brown') swatchColor = 'bg-[#8B4513]';
                  if (color === 'Red') swatchColor = 'bg-red-600';
                  if (color === 'Blue') swatchColor = 'bg-blue-600';
                  if (color === 'Grey') swatchColor = 'bg-gray-400';
                  if (color === 'Green') swatchColor = 'bg-green-700';
                  if (color === 'Navy') swatchColor = 'bg-blue-900';

                  return (
                    <button
                      key={color}
                      disabled={isOutOfStock}
                      onClick={() => setSelectedColor(color)}
                      className={`w-6 h-6 rounded-full cursor-pointer transition-transform ${swatchColor} ${
                        selectedColor === color ? 'scale-125 ring-2 ring-[#D4AF37] ring-offset-2' : 'hover:scale-110'
                      }`}
                      title={color}
                    />
                  );
                })}
              </div>
            </div>

            {/* Quantity Counter */}
            {!isOutOfStock && (
              <div className="mb-6">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#2C1810]/60 mb-2">
                  Quantity
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded border border-gray-200 flex items-center justify-center hover:bg-gray-50 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-12 text-center text-xs font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(10, Math.min(product.stockQuantity, quantity + 1)))}
                    className="w-8 h-8 rounded border border-gray-200 flex items-center justify-center hover:bg-gray-50 cursor-pointer"
                  >
                    +
                  </button>
                  <span className="text-[10px] text-gray-500 font-medium">
                    ({product.stockQuantity} available)
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-4 border-t border-[#8B4513]/10">
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer ${
                isOutOfStock
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-[#8B4513] text-white hover:bg-[#2C1810]'
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Bag
            </button>
            <button
              onClick={() => onWishlistToggle(product.id)}
              className="p-3 border border-[#8B4513]/20 rounded text-[#8B4513] hover:bg-[#F5E6D3]/40 transition-colors cursor-pointer"
              title="Add to Wishlist"
            >
              <Heart className="w-5 h-5" fill={isWishlisted ? '#8B4513' : 'none'} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
