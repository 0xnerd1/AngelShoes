import React, { useState } from 'react';
import { CartItem, Product, User } from '../../types';
import { Trash2, ArrowRight, Info, ShoppingBag, Lock } from 'lucide-react';

interface CartViewProps {
  cart: CartItem[];
  products: Product[];
  onUpdateQuantity: (productId: string, size: number, color: string, quantity: number) => void;
  onRemoveFromCart: (productId: string, size: number, color: string) => void;
  setCurrentPage: (page: string) => void;
  couponDiscount: number;
  onApplyCoupon: (code: string) => boolean;
  currentUser: User | null;
  onShowNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

export default function CartView({
  cart,
  products,
  onUpdateQuantity,
  onRemoveFromCart,
  setCurrentPage,
  couponDiscount,
  onApplyCoupon,
  currentUser,
  onShowNotification
}: CartViewProps) {
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  const handleProceedToCheckout = () => {
    if (!currentUser) {
      onShowNotification('Login required! Please sign in or create an account to proceed to checkout.', 'error');
      setCurrentPage('login');
    } else {
      setCurrentPage('checkout');
    }
  };

  // Hydrate items
  const cartWithProducts = cart.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    return {
      ...item,
      product
    };
  });

  const subtotal = cartWithProducts.reduce((acc, item) => {
    if (!item.product) return acc;
    return acc + item.product.price * item.quantity;
  }, 0);

  const shippingCost = subtotal > 100 || subtotal === 0 ? 0 : 9.99;
  const discountAmount = subtotal * couponDiscount;
  const estTax = (subtotal - discountAmount) * 0.08;
  const totalAmount = subtotal - discountAmount + shippingCost + estTax;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');
    if (!couponInput) return;

    const applied = onApplyCoupon(couponInput.trim().toUpperCase());
    if (applied) {
      setCouponSuccess(`Coupon code applied successfully! Enjoy ${couponInput.trim().toUpperCase() === 'ANGEL15' ? '15%' : '10%'} off.`);
    } else {
      setCouponError('Invalid coupon code. Try ANGEL15 or COMFORT10.');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="bg-[#faf8f5] text-zinc-900 min-h-screen py-20 text-center flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-[#f4ede4] rounded-full flex items-center justify-center mb-4 text-[#825838] border border-[#d09b68]/20 shadow-xs">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-extrabold uppercase tracking-tight text-[#1a120b]">Your Bag is Empty</h3>
        <p className="text-xs text-zinc-500 max-w-sm mx-auto mt-2 leading-relaxed font-medium">
          It looks like you haven't added any footwear to your bag yet. Comfort is waiting!
        </p>
        <button
          onClick={() => setCurrentPage('shop')}
          className="mt-6 bg-[#825838] hover:bg-[#6e472a] text-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest transition-colors rounded-xl cursor-pointer shadow-md"
        >
          Explore Footwear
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
            <span className="text-[#825838] font-bold text-xs uppercase tracking-widest block">Checkout Ready</span>
            <h2 className="text-3xl font-extrabold text-[#1a120b] uppercase tracking-tight">Shopping Bag ({cart.length})</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Left: Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cartWithProducts.map((item) => {
              if (!item.product) return null;
              const product = item.product;

              return (
                <div
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="bg-white p-5 rounded-2xl border border-zinc-200/80 shadow-xs flex flex-col sm:flex-row items-center gap-5 justify-between"
                >
                  {/* Product Detail info */}
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className="w-20 h-20 bg-zinc-50 rounded-xl flex items-center justify-center text-3xl select-none shrink-0 overflow-hidden border border-zinc-200/80">
                      {product.imageUrl && (product.imageUrl.startsWith('http') || product.imageUrl.includes('/')) ? (
                        <img 
                          src={product.imageUrl} 
                          alt={product.name} 
                          className="w-full h-full object-cover object-center"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            const parent = e.currentTarget.parentElement;
                            if (parent && !parent.querySelector('.img-fallback-emoji')) {
                              const fallback = document.createElement('span');
                              fallback.className = "text-3xl select-none img-fallback-emoji";
                              fallback.innerHTML = '👟';
                              parent.appendChild(fallback);
                            }
                          }}
                        />
                      ) : (
                        <span className="text-3xl select-none">👟</span>
                      )}
                    </div>
                    <div>
                      <h4 
                        className="text-sm font-normal text-[#1a120b] hover:text-[#825838] transition-colors cursor-pointer" 
                        onClick={() => setCurrentPage(`detail-${product.id}`)}
                      >
                        {product.name}
                      </h4>
                      <p className="text-[10px] text-zinc-500 font-bold mt-1 uppercase tracking-wider">
                        Size: <span className="text-zinc-900">{item.size}</span> • Accent: <span className="text-zinc-900">{item.color}</span>
                      </p>
                      <div className="text-xs font-bold text-[#1a120b] mt-1">
                        ${product.price.toFixed(2)} each
                      </div>
                    </div>
                  </div>

                  {/* Quantities & Actions */}
                  <div className="flex items-center justify-between w-full sm:w-auto sm:gap-8 border-t sm:border-t-0 border-zinc-100 pt-4 sm:pt-0">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                        className="w-7 h-7 rounded-md border border-zinc-300 flex items-center justify-center hover:bg-zinc-100 cursor-pointer text-xs font-bold"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-xs font-extrabold text-[#1a120b]">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                        className="w-7 h-7 rounded-md border border-zinc-300 flex items-center justify-center hover:bg-zinc-100 cursor-pointer text-xs font-bold"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <div className="text-sm font-extrabold text-[#1a120b]">
                        ${(product.price * item.quantity).toFixed(2)}
                      </div>
                      <button
                        onClick={() => onRemoveFromCart(item.productId, item.size, item.color)}
                        className="text-[10px] text-rose-600 hover:text-rose-800 font-bold uppercase tracking-wider flex items-center gap-1 mt-1 cursor-pointer ml-auto"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Remove
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Right: Order Summary Side Panel */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-zinc-200/80 shadow-xs space-y-4">
              <h3 className="text-lg font-extrabold text-[#1a120b] uppercase tracking-tight border-b border-zinc-200/80 pb-3">
                Order Summary
              </h3>

              <div className="space-y-2.5 text-xs text-zinc-600 font-medium">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-extrabold text-[#1a120b]">${subtotal.toFixed(2)}</span>
                </div>
                
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Discount</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  {shippingCost === 0 ? (
                    <span className="text-emerald-700 font-bold">FREE</span>
                  ) : (
                    <span className="font-extrabold text-[#1a120b]">${shippingCost.toFixed(2)}</span>
                  )}
                </div>

                <div className="flex justify-between">
                  <span>Estimated Tax (8%)</span>
                  <span className="font-extrabold text-[#1a120b]">${estTax.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-zinc-200/80 text-lg font-extrabold text-[#1a120b] uppercase">
                <span>Order Total</span>
                <span className="text-[#825838]">${totalAmount.toFixed(2)}</span>
              </div>

              {/* Discount Form code */}
              <form onSubmit={handleApplyCoupon} className="pt-2">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Have a Promo Code?
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="e.g. ANGEL15"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="bg-[#fcfaf7] border border-zinc-300/80 px-3 py-2 rounded-lg text-xs font-bold text-zinc-900 focus:outline-none focus:border-[#825838] uppercase font-mono flex-1 min-w-0"
                  />
                  <button
                    type="submit"
                    className="bg-[#825838] hover:bg-[#6e472a] text-white text-[10px] font-bold uppercase px-4 py-2 rounded-lg transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-[10px] text-rose-600 font-bold mt-1">{couponError}</p>}
                {couponSuccess && <p className="text-[10px] text-emerald-700 font-bold mt-1">{couponSuccess}</p>}
              </form>

              <button
                onClick={handleProceedToCheckout}
                className="w-full bg-[#825838] hover:bg-[#6e472a] text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer mt-4"
              >
                {!currentUser && <Lock className="w-3.5 h-3.5" />}
                <span>{currentUser ? 'Proceed To Checkout' : 'Sign In To Checkout'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
