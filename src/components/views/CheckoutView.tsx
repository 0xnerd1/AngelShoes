import React, { useState } from 'react';
import { Address, CartItem, Product, User } from '../../types';
import { ShieldCheck, Lock, CreditCard, Sparkles, ArrowRight, UserCheck, AlertCircle } from 'lucide-react';

interface CheckoutViewProps {
  cart: CartItem[];
  products: Product[];
  onPlaceOrder: (shippingAddress: Address, paymentDetails: { cardNum: string; expiry: string; cvc: string }) => void;
  couponDiscount: number;
  currentUser: User | null;
  setCurrentPage: (page: string) => void;
}

export default function CheckoutView({
  cart,
  products,
  onPlaceOrder,
  couponDiscount,
  currentUser,
  setCurrentPage
}: CheckoutViewProps) {
  // Input fields
  const [fullName, setFullName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState('');
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [country, setCountry] = useState('United States');

  // Payment methods selection (PayPal, Visa, Mastercard)
  type PaymentMethod = 'paypal' | 'visa' | 'mastercard';
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('visa');

  // Payment method specific state details
  const [cardNum, setCardNum] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [cardName, setCardName] = useState(currentUser?.name || '');
  const [paypalEmail, setPaypalEmail] = useState(currentUser?.email || '');

  const [processing, setProcessing] = useState(false);

  // Totals calculations
  const cartWithProducts = cart.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    return { ...item, product };
  });

  const subtotal = cartWithProducts.reduce((acc, item) => {
    if (!item.product) return acc;
    return acc + item.product.price * item.quantity;
  }, 0);

  const shippingCost = subtotal > 100 ? 0 : 9.99;
  const discountAmount = subtotal * couponDiscount;
  const tax = (subtotal - discountAmount) * 0.08;
  const totalAmount = subtotal - discountAmount + shippingCost + tax;

  const handleSubmitCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      setCurrentPage('login');
      return;
    }
    if (!fullName || !email || !addressLine1 || !city || !state || !zipCode) {
      return;
    }

    if ((paymentMethod === 'visa' || paymentMethod === 'mastercard') && (!cardNum || !expiry || !cvc)) {
      return;
    }
    if (paymentMethod === 'paypal' && !paypalEmail) {
      return;
    }

    setProcessing(true);

    setTimeout(() => {
      const address: Address = {
        fullName,
        email,
        phone,
        addressLine1,
        addressLine2,
        city,
        state,
        zipCode,
        country
      };

      let finalPaymentInfo = { cardNum: 'PayPal Account', expiry: 'N/A', cvc: 'N/A' };
      if (paymentMethod === 'paypal') {
        finalPaymentInfo = { cardNum: `PayPal (${paypalEmail})`, expiry: 'N/A', cvc: 'N/A' };
      } else if (paymentMethod === 'visa') {
        finalPaymentInfo = { 
          cardNum: `Visa (${cardNum.replace(/\s+/g, '').slice(-4) ? '•••• ' + cardNum.replace(/\s+/g, '').slice(-4) : '•••• 4242'})`, 
          expiry, 
          cvc 
        };
      } else if (paymentMethod === 'mastercard') {
        finalPaymentInfo = { 
          cardNum: `Mastercard (${cardNum.replace(/\s+/g, '').slice(-4) ? '•••• ' + cardNum.replace(/\s+/g, '').slice(-4) : '•••• 5100'})`, 
          expiry, 
          cvc 
        };
      }

      onPlaceOrder(address, finalPaymentInfo);
      setProcessing(false);
    }, 1200);
  };

  return (
    <div className="bg-[#faf8f5] text-zinc-900 font-sans min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="border-b border-zinc-200/80 pb-6 mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#3b2716] text-[#d09b68] px-3.5 py-1 rounded-full mb-2 border border-[#d09b68]/30">
              <Lock className="w-3.5 h-3.5" />
              <span className="font-bold text-[10px] uppercase tracking-widest block">Secure Payment</span>
            </div>
            <h2 className="text-3xl font-extrabold text-[#1a120b] uppercase tracking-tight">Checkout</h2>
          </div>

          {currentUser ? (
            <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-4 py-2 rounded-xl text-xs font-bold">
              <UserCheck className="w-4 h-4 text-emerald-600" />
              <span>Logged in as <strong className="text-emerald-950 font-extrabold">{currentUser.name}</strong></span>
            </div>
          ) : (
            <div className="flex items-center gap-3 bg-amber-50 text-amber-900 border border-amber-200/80 px-4 py-2.5 rounded-xl text-xs font-bold">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Login required to complete order</span>
              <button
                type="button"
                onClick={() => setCurrentPage('login')}
                className="bg-[#825838] hover:bg-[#6e472a] text-white px-3 py-1 rounded-lg font-bold uppercase text-[10px] tracking-wider transition-colors cursor-pointer shadow-xs"
              >
                Sign In
              </button>
            </div>
          )}
        </div>

        {!currentUser && (
          <div className="bg-gradient-to-r from-[#281c12] via-[#1a120b] to-[#110b07] text-white p-6 rounded-2xl mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#3b2716] shadow-md">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-base font-extrabold text-[#d09b68] uppercase tracking-wide">
                Account Login Required Before Ordering
              </h3>
              <p className="text-xs text-zinc-300 font-medium">
                Please sign in to your Angel Shoes account or register a new account to proceed with checkout.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCurrentPage('login')}
              className="bg-[#825838] hover:bg-[#6e472a] text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-widest transition-all cursor-pointer shrink-0 shadow-sm border border-[#d09b68]/30"
            >
              Sign In / Register Now
            </button>
          </div>
        )}

        <form onSubmit={handleSubmitCheckout} className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Left column: Shipping + Payment details */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Shipping Address Panel */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-zinc-200/80 shadow-xs space-y-4">
              <h3 className="text-lg font-extrabold text-[#1a120b] uppercase tracking-tight border-b border-zinc-200/80 pb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#3b2716] text-[#d09b68] text-xs font-bold flex items-center justify-center">1</span>
                Shipping Address
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#fcfaf7] border border-zinc-300/80 rounded-xl px-3.5 py-2.5 text-xs text-zinc-900 font-semibold focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#fcfaf7] border border-zinc-300/80 rounded-xl px-3.5 py-2.5 text-xs text-zinc-900 font-semibold focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#fcfaf7] border border-zinc-300/80 rounded-xl px-3.5 py-2.5 text-xs text-zinc-900 font-semibold focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Country / Region</label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-[#fcfaf7] border border-zinc-300/80 rounded-xl px-3.5 py-2.5 text-xs text-zinc-900 font-bold focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none cursor-pointer"
                  >
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Germany">Germany</option>
                    <option value="France">France</option>
                    <option value="Netherlands">Netherlands</option>
                    <option value="Belgium">Belgium</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Street Address *</label>
                  <input
                    type="text"
                    required
                    value={addressLine1}
                    onChange={(e) => setAddressLine1(e.target.value)}
                    className="w-full bg-[#fcfaf7] border border-zinc-300/80 rounded-xl px-3.5 py-2.5 text-xs text-zinc-900 font-semibold focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Apartment, suite, unit etc. (optional)</label>
                  <input
                    type="text"
                    value={addressLine2}
                    onChange={(e) => setAddressLine2(e.target.value)}
                    className="w-full bg-[#fcfaf7] border border-zinc-300/80 rounded-xl px-3.5 py-2.5 text-xs text-zinc-900 font-semibold focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Town / City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-[#fcfaf7] border border-zinc-300/80 rounded-xl px-3.5 py-2.5 text-xs text-zinc-900 font-semibold focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">State / Province *</label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full bg-[#fcfaf7] border border-zinc-300/80 rounded-xl px-3.5 py-2.5 text-xs text-zinc-900 font-semibold focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">ZIP / Postcode *</label>
                  <input
                    type="text"
                    required
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    className="w-full bg-[#fcfaf7] border border-zinc-300/80 rounded-xl px-3.5 py-2.5 text-xs text-zinc-900 font-semibold focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Payment details */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-zinc-200/80 shadow-xs space-y-6">
              <div className="flex justify-between items-center border-b border-zinc-200/80 pb-3">
                <h3 className="text-lg font-extrabold text-[#1a120b] uppercase tracking-tight flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#3b2716] text-[#d09b68] text-xs font-bold flex items-center justify-center">2</span>
                  Payment Method
                </h3>
                <div className="flex items-center gap-1.5 bg-[#f4ede4] px-2.5 py-1 rounded-full text-[9px] uppercase font-bold text-[#1a120b]">
                  <Lock className="w-3 h-3 text-emerald-600" />
                  SSL 256-Bit Encrypted
                </div>
              </div>

              {/* 3 Payment Methods Selector: PayPal, Visa, Mastercard */}
              <div className="space-y-3">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  Select Payment Gateway
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { 
                      id: 'visa', 
                      name: 'Visa', 
                      subtext: 'Credit / Debit Card',
                      badge: 'VISA',
                      badgeBg: 'bg-blue-900 text-white font-extrabold italic text-xs tracking-wider px-2 py-0.5 rounded' 
                    },
                    { 
                      id: 'mastercard', 
                      name: 'Mastercard', 
                      subtext: 'Credit / Debit Card',
                      badge: 'MC',
                      badgeBg: 'bg-red-600 text-white font-extrabold text-xs tracking-wider px-2 py-0.5 rounded' 
                    },
                    { 
                      id: 'paypal', 
                      name: 'PayPal', 
                      subtext: 'Fast 1-Click Checkout',
                      badge: 'PayPal',
                      badgeBg: 'bg-blue-600 text-white font-bold text-xs px-2 py-0.5 rounded' 
                    },
                  ].map((pm) => (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id as PaymentMethod)}
                      className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                        paymentMethod === pm.id
                          ? 'bg-[#1a120b] text-white border-[#1a120b] shadow-md ring-2 ring-[#825838]'
                          : 'bg-[#fcfaf7] hover:bg-[#f4ede4] text-zinc-900 border-zinc-200/80'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={pm.badgeBg}>{pm.badge}</span>
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                          paymentMethod === pm.id ? 'border-[#d09b68] bg-[#d09b68]' : 'border-zinc-300'
                        }`}>
                          {paymentMethod === pm.id && <div className="w-1.5 h-1.5 rounded-full bg-[#1a120b]" />}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-extrabold uppercase tracking-wide">{pm.name}</p>
                        <p className={`text-[10px] font-medium ${paymentMethod === pm.id ? 'text-zinc-300' : 'text-zinc-500'}`}>
                          {pm.subtext}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Details Panel based on selected method */}
              <div className="bg-[#fcfaf7] p-5 rounded-2xl border border-zinc-200/80 space-y-4">
                
                {/* Visa or Mastercard Form */}
                {(paymentMethod === 'visa' || paymentMethod === 'mastercard') && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-bold text-zinc-700 border-b border-zinc-200/80 pb-2">
                      <span className="uppercase text-[11px] font-extrabold text-[#1a120b]">
                        {paymentMethod === 'visa' ? 'Visa Secure Checkout' : 'Mastercard Identity Check'}
                      </span>
                      <CreditCard className="w-4 h-4 text-zinc-500" />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                        Cardholder Name *
                      </label>
                      <input
                        type="text"
                        required={(paymentMethod === 'visa' || paymentMethod === 'mastercard')}
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        className="w-full bg-white border border-zinc-300/80 rounded-xl px-3.5 py-2.5 text-xs text-zinc-900 font-semibold focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                        {paymentMethod === 'visa' ? 'Visa Card Number *' : 'Mastercard Number *'}
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          required={(paymentMethod === 'visa' || paymentMethod === 'mastercard')}
                          maxLength={19}
                          value={cardNum}
                          onChange={(e) => setCardNum(e.target.value.replace(/[^\d ]/g, ''))}
                          className="w-full bg-white border border-zinc-300/80 rounded-xl px-3.5 py-2.5 pl-10 text-xs text-zinc-900 font-mono font-bold focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none"
                        />
                        <CreditCard className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                          Expiration (MM/YY) *
                        </label>
                        <input
                          type="text"
                          required={(paymentMethod === 'visa' || paymentMethod === 'mastercard')}
                          maxLength={5}
                          value={expiry}
                          onChange={(e) => setExpiry(e.target.value)}
                          className="w-full bg-white border border-zinc-300/80 rounded-xl px-3.5 py-2.5 text-xs text-zinc-900 font-mono font-bold text-center focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                          CVV / CVC *
                        </label>
                        <input
                          type="password"
                          required={(paymentMethod === 'visa' || paymentMethod === 'mastercard')}
                          maxLength={4}
                          value={cvc}
                          onChange={(e) => setCvc(e.target.value.replace(/\D/g, ''))}
                          className="w-full bg-white border border-zinc-300/80 rounded-xl px-3.5 py-2.5 text-xs text-zinc-900 font-mono font-bold text-center focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* PayPal Form */}
                {paymentMethod === 'paypal' && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-blue-900 border-b border-zinc-200/80 pb-2">
                      <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-[10px] font-bold">PayPal</span>
                      <span>Express One-Touch Authorized Gateway</span>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                        PayPal Account Email *
                      </label>
                      <input
                        type="email"
                        required={paymentMethod === 'paypal'}
                        value={paypalEmail}
                        onChange={(e) => setPaypalEmail(e.target.value)}
                        className="w-full bg-white border border-zinc-300/80 rounded-xl px-3.5 py-2.5 text-xs text-zinc-900 font-semibold focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none"
                      />
                    </div>
                    <p className="text-[11px] text-zinc-500 font-medium">
                      Order authorization will complete through your connected PayPal account upon clicking place order.
                    </p>
                  </div>
                )}

              </div>

              <div className="pt-2 flex items-center gap-2 text-[10px] text-zinc-500 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Guaranteed 100% secure checkout session via encrypted protocol.
              </div>
            </div>

          </div>

          {/* Right Column: Order Summary */}
          <div>
            <div className="bg-white p-6 rounded-2xl border border-zinc-200/80 shadow-xs space-y-4">
              <h3 className="text-lg font-extrabold text-[#1a120b] uppercase tracking-tight border-b border-zinc-200/80 pb-3">
                Order Items ({cart.length})
              </h3>

              {/* List of items */}
              <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                {cartWithProducts.map((item) => {
                  if (!item.product) return null;
                  const product = item.product;

                  return (
                    <div key={`${item.productId}-${item.size}-${item.color}`} className="flex items-center gap-3 text-xs justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 bg-zinc-50 border border-zinc-200/80 rounded-lg flex items-center justify-center text-lg select-none overflow-hidden">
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
                                  fallback.className = "text-lg select-none img-fallback-emoji";
                                  fallback.innerHTML = '👟';
                                  parent.appendChild(fallback);
                                }
                              }}
                            />
                          ) : (
                            <span className="text-lg select-none">👟</span>
                          )}
                        </span>
                        <div className="max-w-32 truncate">
                          <p className="font-normal text-[#1a120b] leading-tight truncate">{product.name}</p>
                          <p className="text-[9px] text-zinc-500 font-medium">Qty: {item.quantity} • Sz: {item.size}</p>
                        </div>
                      </div>
                      <span className="font-normal text-[#1a120b]">${(product.price * item.quantity).toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>

              {/* Price breakdown */}
              <div className="space-y-2 text-xs text-zinc-600 font-medium border-t border-zinc-200/80 pt-3">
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
                  <span>Shipping Fee</span>
                  {shippingCost === 0 ? <span className="text-emerald-700 font-bold">FREE</span> : <span className="font-extrabold text-[#1a120b]">${shippingCost.toFixed(2)}</span>}
                </div>
                <div className="flex justify-between">
                  <span>Sales Tax (8%)</span>
                  <span className="font-extrabold text-[#1a120b]">${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between items-center border-t border-zinc-200/80 pt-3 text-lg font-extrabold text-[#1a120b] uppercase">
                <span>Total Due</span>
                <span className="text-[#825838]">${totalAmount.toFixed(2)}</span>
              </div>

              <button
                type="submit"
                disabled={processing}
                className={`w-full py-3.5 text-xs font-bold uppercase tracking-widest text-white rounded-xl shadow-md transition-all mt-4 cursor-pointer flex items-center justify-center gap-2 ${
                  processing ? 'bg-zinc-400 cursor-not-allowed' : 'bg-[#825838] hover:bg-[#6e472a]'
                }`}
              >
                {processing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing Payment...
                  </>
                ) : (
                  <>
                    <span>Pay ${totalAmount.toFixed(2)} Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>

        </form>

      </div>
    </div>
  );
}
