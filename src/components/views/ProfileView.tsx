import React, { useState, useEffect } from 'react';
import { User, Order, Product, Address } from '../../types';
import { 
  ShoppingBag, 
  UserCheck, 
  CreditCard, 
  MapPin, 
  Lock, 
  User as UserIcon, 
  CheckCircle2, 
  Truck, 
  Clock, 
  Trash2, 
  Plus, 
  Sparkles,
  ArrowLeft,
  Compass,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProfileViewProps {
  currentUser: User | null;
  orders: Order[];
  products: Product[];
  setCurrentPage: (page: string) => void;
  onUpdateUser?: (updatedUser: User) => void;
  onShowNotification?: (message: string, type: 'success' | 'error' | 'info') => void;
}

interface SavedCard {
  id: string;
  cardNumber: string;
  cardHolder: string;
  expiry: string;
  cardType: 'Visa' | 'Mastercard' | 'Amex';
  cardStyle: 'gold' | 'black' | 'burgundy';
  bankName: string;
}

export default function ProfileView({
  currentUser,
  orders,
  products,
  setCurrentPage,
  onUpdateUser,
  onShowNotification
}: ProfileViewProps) {
  
  if (!currentUser) {
    return (
      <div id="login-redirect-container" className="bg-[#faf8f5] text-zinc-900 min-h-screen py-20 text-center flex flex-col items-center justify-center">
        <h3 className="text-2xl font-extrabold uppercase tracking-tight text-[#1a120b]">Please log in to view your profile</h3>
        <button
          id="btn-profile-login-redirect"
          onClick={() => setCurrentPage('login')}
          className="mt-4 bg-[#825838] hover:bg-[#6e472a] text-white px-6 py-2.5 text-xs font-bold uppercase rounded-xl cursor-pointer shadow-sm"
        >
          Go To Login
        </button>
      </div>
    );
  }

  const [activeTab, setActiveTab] = useState<'orders' | 'profile' | 'address' | 'payment'>('orders');
  const [selectedTrackingOrderId, setSelectedTrackingOrderId] = useState<string | null>(null);

  const [profileName, setProfileName] = useState(currentUser.name || '');
  const [profileEmail, setProfileEmail] = useState(currentUser.email || '');
  const [profilePassword, setProfilePassword] = useState(currentUser.password || '');
  const [profilePhone, setProfilePhone] = useState('555-902-1200');

  const [addrFullName, setAddrFullName] = useState(currentUser.addressBook?.fullName || currentUser.name || '');
  const [addrEmail, setAddrEmail] = useState(currentUser.addressBook?.email || currentUser.email || '');
  const [addrPhone, setAddrPhone] = useState(currentUser.addressBook?.phone || '');
  const [addrLine1, setAddrLine1] = useState(currentUser.addressBook?.addressLine1 || '');
  const [addrLine2, setAddrLine2] = useState(currentUser.addressBook?.addressLine2 || '');
  const [addrCity, setAddrCity] = useState(currentUser.addressBook?.city || '');
  const [addrState, setAddrState] = useState(currentUser.addressBook?.state || '');
  const [addrZip, setAddrZip] = useState(currentUser.addressBook?.zipCode || '');
  const [addrCountry, setAddrCountry] = useState(currentUser.addressBook?.country || 'United States');

  const [savedCards, setSavedCards] = useState<SavedCard[]>(() => {
    const local = localStorage.getItem(`angel_saved_payments_${currentUser.id}`);
    if (local) {
      try { return JSON.parse(local); } catch (e) { return []; }
    }
    return [
      {
        id: 'card-1',
        cardNumber: '•••• •••• •••• 5491',
        cardHolder: currentUser.name.toUpperCase(),
        expiry: '12/29',
        cardType: 'Visa',
        cardStyle: 'gold',
        bankName: 'Angel Premium Reserve'
      },
      {
        id: 'card-2',
        cardNumber: '•••• •••• •••• 8820',
        cardHolder: currentUser.name.toUpperCase(),
        expiry: '08/31',
        cardType: 'Mastercard',
        cardStyle: 'black',
        bankName: 'Onyx Private Wealth'
      }
    ];
  });

  const [newCardNumber, setNewCardNumber] = useState('');
  const [newCardHolder, setNewCardHolder] = useState('');
  const [newCardExpiry, setNewCardExpiry] = useState('');
  const [newCardType, setNewCardType] = useState<'Visa' | 'Mastercard' | 'Amex'>('Visa');
  const [newCardStyle, setNewCardStyle] = useState<'gold' | 'black' | 'burgundy'>('gold');
  const [newCardBank, setNewCardBank] = useState('Angel Premium Reserve');
  const [isAddingCard, setIsAddingCard] = useState(false);

  useEffect(() => {
    localStorage.setItem(`angel_saved_payments_${currentUser.id}`, JSON.stringify(savedCards));
  }, [savedCards, currentUser.id]);

  useEffect(() => {
    if (currentUser) {
      setProfileName(currentUser.name || '');
      setProfileEmail(currentUser.email || '');
      setProfilePassword(currentUser.password || '');
      setAddrFullName(currentUser.addressBook?.fullName || currentUser.name || '');
      setAddrEmail(currentUser.addressBook?.email || currentUser.email || '');
      setAddrPhone(currentUser.addressBook?.phone || '');
      setAddrLine1(currentUser.addressBook?.addressLine1 || '');
      setAddrLine2(currentUser.addressBook?.addressLine2 || '');
      setAddrCity(currentUser.addressBook?.city || '');
      setAddrState(currentUser.addressBook?.state || '');
      setAddrZip(currentUser.addressBook?.zipCode || '');
      setAddrCountry(currentUser.addressBook?.country || 'United States');
    }
  }, [currentUser]);

  const userOrders = orders.filter(o => o.shippingAddress.email.toLowerCase() === currentUser.email.toLowerCase());

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileName.trim() || !profileEmail.trim()) {
      onShowNotification?.('Name and email cannot be blank.', 'error');
      return;
    }
    const updatedUser: User = {
      ...currentUser,
      name: profileName,
      email: profileEmail,
      password: profilePassword
    };
    onUpdateUser?.(updatedUser);
    onShowNotification?.('Your profile was updated successfully.', 'success');
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrFullName.trim() || !addrLine1.trim() || !addrCity.trim() || !addrZip.trim()) {
      onShowNotification?.('Please complete all required shipping fields.', 'error');
      return;
    }
    const newAddress: Address = {
      fullName: addrFullName,
      email: addrEmail,
      phone: addrPhone,
      addressLine1: addrLine1,
      addressLine2: addrLine2,
      city: addrCity,
      state: addrState,
      zipCode: addrZip,
      country: addrCountry
    };
    const updatedUser: User = {
      ...currentUser,
      addressBook: newAddress
    };
    onUpdateUser?.(updatedUser);
    onShowNotification?.('Your delivery address has been saved.', 'success');
  };

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCardNumber.trim() || !newCardHolder.trim() || !newCardExpiry.trim()) {
      onShowNotification?.('Please fill in all credit card information.', 'error');
      return;
    }

    const stripped = newCardNumber.replace(/\s+/g, '');
    const lastFour = stripped.length >= 4 ? stripped.slice(-4) : stripped;
    const formattedNum = `•••• •••• •••• ${lastFour}`;

    const newCard: SavedCard = {
      id: 'card-' + Date.now(),
      cardNumber: formattedNum,
      cardHolder: newCardHolder.toUpperCase(),
      expiry: newCardExpiry,
      cardType: newCardType,
      cardStyle: newCardStyle,
      bankName: newCardBank || 'Private Premium Issuer'
    };

    setSavedCards([newCard, ...savedCards]);
    setNewCardNumber('');
    setNewCardHolder('');
    setNewCardExpiry('');
    setIsAddingCard(false);
    onShowNotification?.('New payment method linked successfully.', 'success');
  };

  const handleDeleteCard = (cardId: string) => {
    setSavedCards(savedCards.filter(c => c.id !== cardId));
    onShowNotification?.('Payment method removed.', 'info');
  };

  const getCardStyleClass = (style: 'gold' | 'black' | 'burgundy') => {
    switch (style) {
      case 'gold':
        return 'bg-gradient-to-br from-black via-zinc-900 to-amber-950 text-white border border-amber-500/30';
      case 'black':
        return 'bg-gradient-to-br from-zinc-950 via-zinc-900 to-black text-white border border-zinc-800';
      case 'burgundy':
        return 'bg-gradient-to-br from-zinc-900 via-rose-950 to-black text-white border border-rose-900/40';
      default:
        return 'bg-black text-white';
    }
  };

  const trackedOrder = userOrders.find(o => o.id === selectedTrackingOrderId);

  return (
    <div id="customer-profile-viewport" className="bg-[#faf8f5] text-zinc-900 font-sans min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Title */}
        <div className="border-b border-zinc-200/80 pb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <span className="text-[#825838] font-bold text-xs uppercase tracking-widest block">Customer Concierge Workspace</span>
            <h2 className="text-3xl font-extrabold text-[#1a120b] uppercase tracking-tight">Your Profile</h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#1a120b] text-[#d09b68] border border-[#d09b68]/30 rounded-full flex items-center justify-center font-extrabold text-lg shadow-xs">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-extrabold text-sm text-[#1a120b]">{currentUser.name}</p>
              <p className="text-[10px] text-zinc-500 font-mono font-medium">{currentUser.email}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Navigation Tabs Sidebar */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-zinc-50 rounded-2xl border border-zinc-200 shadow-2xs p-5 space-y-5">
              <div className="text-center pb-4 border-b border-zinc-200">
                <span className="inline-flex items-center gap-1.5 bg-black text-[#FFCC00] px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider">
                  <UserCheck className="w-3.5 h-3.5" />
                  Verified Customer
                </span>
              </div>

              <nav className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 scrollbar-none">
                <button
                  id="tab-profile-orders"
                  onClick={() => { setActiveTab('orders'); setSelectedTrackingOrderId(null); }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer w-full text-left ${
                    activeTab === 'orders'
                      ? 'bg-black text-white'
                      : 'text-zinc-600 hover:bg-zinc-200/60 hover:text-black'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span>Orders & Track</span>
                </button>

                <button
                  id="tab-profile-personal"
                  onClick={() => setActiveTab('profile')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer w-full text-left ${
                    activeTab === 'profile'
                      ? 'bg-black text-white'
                      : 'text-zinc-600 hover:bg-zinc-200/60 hover:text-black'
                  }`}
                >
                  <UserIcon className="w-4 h-4 shrink-0" />
                  <span>Personal Details</span>
                </button>

                <button
                  id="tab-profile-address"
                  onClick={() => setActiveTab('address')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer w-full text-left ${
                    activeTab === 'address'
                      ? 'bg-black text-white'
                      : 'text-zinc-600 hover:bg-zinc-200/60 hover:text-black'
                  }`}
                >
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Address Book</span>
                </button>

                <button
                  id="tab-profile-payment"
                  onClick={() => setActiveTab('payment')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer w-full text-left ${
                    activeTab === 'payment'
                      ? 'bg-black text-white'
                      : 'text-zinc-600 hover:bg-zinc-200/60 hover:text-black'
                  }`}
                >
                  <CreditCard className="w-4 h-4 shrink-0" />
                  <span>Payment Methods</span>
                </button>
              </nav>
            </div>

            {/* Advisory Card */}
            <div className="bg-zinc-100 border border-zinc-200 p-5 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-black font-black">
                <Compass className="w-4 h-4" />
                <p className="text-[10px] uppercase tracking-wider">Angel Comfort Guidance</p>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed font-medium">
                We recommend wearing your new footwear indoors for 15 minutes daily during the first week to allow the orthotic memory footbed to mold to your feet.
              </p>
            </div>
          </div>

          {/* Right Column: Tab Viewports Panel */}
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab + (selectedTrackingOrderId ? '-tracking' : '-normal')}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="bg-white p-6 sm:p-8 rounded-2xl border border-zinc-200 shadow-2xs"
              >
                
                {/* TAB 1: ORDERS & tracking */}
                {activeTab === 'orders' && !selectedTrackingOrderId && (
                  <div className="space-y-6">
                    <h4 className="text-lg font-black text-zinc-900 border-b border-zinc-200 pb-3 flex items-center gap-2 uppercase tracking-tight">
                      <ShoppingBag className="w-5 h-5 text-black" />
                      Purchase History ({userOrders.length})
                    </h4>

                    {userOrders.length === 0 ? (
                      <div className="text-center py-12 space-y-3">
                        <ShoppingBag className="w-12 h-12 text-zinc-300 mx-auto" />
                        <p className="text-xs text-zinc-500 font-medium">You haven't placed any orders yet.</p>
                        <button
                          onClick={() => setCurrentPage('shop')}
                          className="mt-4 bg-black text-white px-6 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer hover:bg-zinc-800"
                        >
                          Start Shopping
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {userOrders.map((order) => (
                          <div key={order.id} className="border border-zinc-200 rounded-2xl overflow-hidden shadow-2xs hover:border-black transition-colors">
                            {/* Header of card */}
                            <div className="bg-zinc-50 px-5 py-4 border-b border-zinc-200 flex flex-wrap justify-between items-center text-xs gap-3">
                              <div className="flex flex-wrap gap-x-6 gap-y-2">
                                <div>
                                  <p className="text-[9px] text-zinc-400 font-black uppercase tracking-wider">Order Reference</p>
                                  <p className="font-mono font-black text-black">{order.id}</p>
                                </div>
                                <div>
                                  <p className="text-[9px] text-zinc-400 font-black uppercase tracking-wider">Date Placed</p>
                                  <p className="font-black text-zinc-900">{order.orderDate || 'July 2026'}</p>
                                </div>
                                <div>
                                  <p className="text-[9px] text-zinc-400 font-black uppercase tracking-wider">Total Paid</p>
                                  <p className="font-black text-zinc-900">${order.totalAmount.toFixed(2)}</p>
                                </div>
                              </div>

                              <div className="flex items-center gap-2.5">
                                <span className={`text-[9px] uppercase font-black px-2.5 py-1 rounded-full border ${
                                  order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' :
                                  order.status === 'Shipped' ? 'bg-blue-50 text-blue-800 border-blue-200' :
                                  order.status === 'Cancelled' ? 'bg-rose-50 text-rose-800 border-rose-200' :
                                  'bg-amber-50 text-amber-800 border-amber-200'
                                }`}>
                                  {order.status}
                                </span>
                                
                                <button
                                  type="button"
                                  onClick={() => setSelectedTrackingOrderId(order.id)}
                                  className="bg-black hover:bg-zinc-800 text-white px-3.5 py-1.5 text-[10px] font-black uppercase tracking-wider rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
                                >
                                  <Truck className="w-3.5 h-3.5" />
                                  Track Package
                                </button>
                              </div>
                            </div>

                            {/* Ordered items detail */}
                            <div className="p-4 space-y-3.5 bg-white text-xs divide-y divide-zinc-100">
                              {order.items.map((item, index) => {
                                const product = products.find(p => p.id === item.productId);
                                const imgUrl = product?.imageUrl || item.imageUrl || '';
                                const name = product?.name || item.productName || 'Footwear';
                                const isHttpImg = imgUrl && (
                                  imgUrl.startsWith('http') || 
                                  imgUrl.startsWith('https') || 
                                  imgUrl.includes('/') || 
                                  imgUrl.includes('.')
                                );
                                return (
                                  <div key={index} className="flex justify-between items-center pt-3.5 first:pt-0">
                                    <div className="flex items-center gap-3">
                                      {isHttpImg ? (
                                        <div className="relative w-11 h-11 shrink-0">
                                          <img 
                                            src={imgUrl} 
                                            alt={name} 
                                            className="w-11 h-11 object-cover rounded-xl border border-zinc-200 shrink-0 shadow-2xs" 
                                            referrerPolicy="no-referrer"
                                            onError={(e) => {
                                              e.currentTarget.style.display = 'none';
                                              const parent = e.currentTarget.parentElement;
                                              if (parent && !parent.querySelector('.img-fallback-emoji')) {
                                                const fallback = document.createElement('span');
                                                fallback.className = "w-11 h-11 img-fallback-emoji bg-zinc-100 rounded-xl flex items-center justify-center text-xl select-none shrink-0 border border-zinc-200 absolute inset-0";
                                                fallback.innerHTML = '👟';
                                                parent.appendChild(fallback);
                                              }
                                            }}
                                          />
                                        </div>
                                      ) : (
                                        <span className="w-11 h-11 bg-zinc-100 rounded-xl flex items-center justify-center text-xl select-none shrink-0 border border-zinc-200">
                                          👟
                                        </span>
                                      )}
                                      <div>
                                        <p className="font-black text-zinc-900">{name}</p>
                                        <p className="text-[10px] text-zinc-500 font-medium">Size: {item.size} • Color Accent: {item.color} • Qty: {item.quantity}</p>
                                      </div>
                                    </div>
                                    <span className="font-black text-zinc-900">${(item.price * item.quantity).toFixed(2)}</span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* TAB 1 TRACKING DETAILED EXPANSION SECTION */}
                {activeTab === 'orders' && selectedTrackingOrderId && trackedOrder && (
                  <div className="space-y-6">
                    
                    {/* Back button */}
                    <button
                      onClick={() => setSelectedTrackingOrderId(null)}
                      className="flex items-center gap-2 text-xs font-black text-zinc-600 hover:text-black transition-colors cursor-pointer uppercase tracking-wider"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back to Orders Log
                    </button>

                    <div className="border border-zinc-200 rounded-2xl overflow-hidden shadow-2xs">
                      {/* Head Banner */}
                      <div className="bg-black text-white p-6 space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[9px] uppercase tracking-widest text-[#FFCC00] font-black block">Delivery Tracking</span>
                            <h4 className="text-xl font-black uppercase tracking-tight">Package Progress Details</h4>
                          </div>
                          <span className="bg-zinc-800 text-[#FFCC00] text-[10px] font-black uppercase px-3 py-1 rounded-full border border-zinc-700">
                            AX-{trackedOrder.id.replace('ORD-', '')}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-xs font-medium">
                          <div>
                            <p className="text-zinc-400 text-[10px] uppercase font-bold">Courier Carrier</p>
                            <p className="font-bold text-white">Angel Express</p>
                          </div>
                          <div>
                            <p className="text-zinc-400 text-[10px] uppercase font-bold">Estimated Delivery</p>
                            <p className="font-bold text-[#FFCC00]">{trackedOrder.estimatedDelivery || 'Within 3-4 business days'}</p>
                          </div>
                          <div>
                            <p className="text-zinc-400 text-[10px] uppercase font-bold">Shipping Method</p>
                            <p className="font-bold text-white">Standard Courier</p>
                          </div>
                          <div>
                            <p className="text-zinc-400 text-[10px] uppercase font-bold">Status</p>
                            <p className="font-black uppercase tracking-wider text-emerald-400">{trackedOrder.status}</p>
                          </div>
                        </div>
                      </div>

                      {/* Step-by-step visual tracker */}
                      <div className="p-6 bg-white space-y-8">
                        <h5 className="font-black text-sm text-zinc-900 uppercase tracking-tight border-b border-zinc-200 pb-2">Tracking Progress Timeline</h5>
                        
                        <div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-zinc-200">
                          
                          {/* Step 1: Confirmed */}
                          <div className="relative">
                            <div className={`absolute -left-[30px] top-0.5 w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                              ['Pending', 'Processing', 'Shipped', 'Delivered'].includes(trackedOrder.status)
                                ? 'bg-black border-black text-[#FFCC00]'
                                : 'bg-white border-zinc-200 text-zinc-300'
                            }`}>
                              <CheckCircle2 className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="font-black text-xs text-zinc-900 uppercase">Order Placed & Confirmed</p>
                              <p className="text-[10px] text-zinc-500 font-medium mt-0.5">Secure payment validated. Order registered in system.</p>
                            </div>
                          </div>

                          {/* Step 2: Processing */}
                          <div className="relative">
                            <div className={`absolute -left-[30px] top-0.5 w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                              ['Processing', 'Shipped', 'Delivered'].includes(trackedOrder.status)
                                ? 'bg-black border-black text-[#FFCC00]'
                                : trackedOrder.status === 'Pending'
                                ? 'bg-amber-100 border-black text-black animate-pulse'
                                : 'bg-white border-zinc-200 text-zinc-300'
                            }`}>
                              <Clock className="w-3.5 h-3.5" />
                            </div>
                            <div>
                              <p className="font-black text-xs text-zinc-900 uppercase">Quality Check & Packaging</p>
                              <p className="text-[10px] text-zinc-500 font-medium mt-0.5">Footwear inspected and securely boxed for shipping.</p>
                            </div>
                          </div>

                          {/* Step 3: Shipped */}
                          <div className="relative">
                            <div className={`absolute -left-[30px] top-0.5 w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                              ['Shipped', 'Delivered'].includes(trackedOrder.status)
                                ? 'bg-black border-black text-[#FFCC00]'
                                : trackedOrder.status === 'Processing'
                                ? 'bg-amber-100 border-black text-black animate-pulse'
                                : 'bg-white border-zinc-200 text-zinc-300'
                            }`}>
                              <Truck className="w-3.5 h-3.5" />
                            </div>
                            <div>
                              <p className="font-black text-xs text-zinc-900 uppercase">Dispatched to Courier</p>
                              <p className="text-[10px] text-zinc-500 font-medium mt-0.5">In transit to your local distribution center.</p>
                            </div>
                          </div>

                          {/* Step 4: Delivered */}
                          <div className="relative">
                            <div className={`absolute -left-[30px] top-0.5 w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                              trackedOrder.status === 'Delivered'
                                ? 'bg-black border-black text-[#FFCC00]'
                                : trackedOrder.status === 'Shipped'
                                ? 'bg-amber-100 border-black text-black animate-pulse'
                                : 'bg-white border-zinc-200 text-zinc-300'
                            }`}>
                              <CheckCircle2 className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="font-black text-xs text-zinc-900 uppercase">Delivered</p>
                              <p className="text-[10px] text-zinc-500 font-medium mt-0.5">Safely delivered to destination address.</p>
                            </div>
                          </div>

                        </div>

                        {/* Package contents */}
                        <div className="mt-8 border-t border-zinc-200 pt-6 space-y-4">
                          <p className="font-black text-xs text-zinc-900 uppercase">Package Items:</p>
                          <div className="space-y-2.5">
                            {trackedOrder.items.map((item, idx) => (
                              <div key={idx} className="flex justify-between items-center text-xs text-zinc-700 bg-zinc-50 p-3 rounded-xl border border-zinc-200">
                                <div>
                                  <p className="font-black text-zinc-900">{item.productName}</p>
                                  <p className="text-[10px] text-zinc-500 font-medium">Size: {item.size} • Color Accent: {item.color} • Qty: {item.quantity}</p>
                                </div>
                                <span className="font-black text-black">${(item.price * item.quantity).toFixed(2)}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>
                    </div>

                  </div>
                )}

                {/* TAB 2: EDIT PROFILE */}
                {activeTab === 'profile' && (
                  <div className="space-y-6">
                    <h4 className="text-lg font-black text-zinc-900 border-b border-zinc-200 pb-3 flex items-center gap-2 uppercase tracking-tight">
                      <UserIcon className="w-5 h-5 text-black" />
                      Personal Details & Security
                    </h4>

                    <form onSubmit={handleSaveProfile} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">Your Full Name</label>
                          <input
                            type="text"
                            required
                            value={profileName}
                            onChange={(e) => setProfileName(e.target.value)}
                            className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-2.5 font-semibold focus:ring-1 focus:ring-black focus:outline-none text-xs"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">Registered Email Address</label>
                          <input
                            type="email"
                            required
                            value={profileEmail}
                            onChange={(e) => setProfileEmail(e.target.value)}
                            className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-2.5 font-semibold focus:ring-1 focus:ring-black focus:outline-none text-xs"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">Contact Number</label>
                          <input
                            type="tel"
                            value={profilePhone}
                            onChange={(e) => setProfilePhone(e.target.value)}
                            placeholder="e.g. 555-902-1200"
                            className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-2.5 font-semibold focus:ring-1 focus:ring-black focus:outline-none text-xs"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">Account Password</label>
                          <div className="relative">
                            <input
                              type="password"
                              required
                              value={profilePassword}
                              onChange={(e) => setProfilePassword(e.target.value)}
                              className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-2.5 pl-10 font-semibold focus:ring-1 focus:ring-black focus:outline-none text-xs"
                            />
                            <Lock className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-zinc-200 flex justify-end">
                        <button
                          type="submit"
                          className="bg-black hover:bg-zinc-800 text-white px-6 py-3 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer transition-colors shadow-sm"
                        >
                          Save Profile Changes
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* TAB 3: ADDRESS BOOK */}
                {activeTab === 'address' && (
                  <div className="space-y-6">
                    <h4 className="text-lg font-black text-zinc-900 border-b border-zinc-200 pb-3 flex items-center gap-2 uppercase tracking-tight">
                      <MapPin className="w-5 h-5 text-black" />
                      Primary Address Book
                    </h4>

                    <form onSubmit={handleSaveAddress} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">Consignee Full Name *</label>
                          <input
                            type="text"
                            required
                            value={addrFullName}
                            onChange={(e) => setAddrFullName(e.target.value)}
                            placeholder="e.g. Hassan Khan"
                            className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-2.5 font-semibold focus:ring-1 focus:ring-black focus:outline-none text-xs"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">Delivery Contact Email *</label>
                          <input
                            type="email"
                            required
                            value={addrEmail}
                            onChange={(e) => setAddrEmail(e.target.value)}
                            placeholder="customer@angelshoes.com"
                            className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-2.5 font-semibold focus:ring-1 focus:ring-black focus:outline-none text-xs"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">Delivery Mobile Phone *</label>
                          <input
                            type="tel"
                            required
                            value={addrPhone}
                            onChange={(e) => setAddrPhone(e.target.value)}
                            placeholder="+1 (555) 902-1200"
                            className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-2.5 font-semibold focus:ring-1 focus:ring-black focus:outline-none text-xs"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                        <div className="sm:col-span-8 space-y-1.5">
                          <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">Street Address *</label>
                          <input
                            type="text"
                            required
                            value={addrLine1}
                            onChange={(e) => setAddrLine1(e.target.value)}
                            placeholder="e.g. 704 Serenity Ridge"
                            className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-2.5 font-semibold focus:ring-1 focus:ring-black focus:outline-none text-xs"
                          />
                        </div>
                        <div className="sm:col-span-4 space-y-1.5">
                          <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">Apt, Suite, Unit</label>
                          <input
                            type="text"
                            value={addrLine2}
                            onChange={(e) => setAddrLine2(e.target.value)}
                            placeholder="e.g. Suite 40B"
                            className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-2.5 font-semibold focus:ring-1 focus:ring-black focus:outline-none text-xs"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">City *</label>
                          <input
                            type="text"
                            required
                            value={addrCity}
                            onChange={(e) => setAddrCity(e.target.value)}
                            placeholder="Boston"
                            className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-2.5 font-semibold focus:ring-1 focus:ring-black focus:outline-none text-xs"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">State *</label>
                          <input
                            type="text"
                            required
                            value={addrState}
                            onChange={(e) => setAddrState(e.target.value)}
                            placeholder="MA"
                            className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-2.5 font-semibold focus:ring-1 focus:ring-black focus:outline-none text-xs"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">ZIP Code *</label>
                          <input
                            type="text"
                            required
                            value={addrZip}
                            onChange={(e) => setAddrZip(e.target.value)}
                            placeholder="02108"
                            className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-2.5 font-semibold focus:ring-1 focus:ring-black focus:outline-none text-xs"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">Country *</label>
                          <input
                            type="text"
                            required
                            value={addrCountry}
                            onChange={(e) => setAddrCountry(e.target.value)}
                            placeholder="United States"
                            className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-2.5 font-semibold focus:ring-1 focus:ring-black focus:outline-none text-xs"
                          />
                        </div>
                      </div>

                      <div className="pt-4 border-t border-zinc-200 flex justify-end">
                        <button
                          type="submit"
                          className="bg-black hover:bg-zinc-800 text-white px-6 py-3 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer transition-colors shadow-sm"
                        >
                          Save Address Details
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* TAB 4: CREDIT CARDS PAYMENT */}
                {activeTab === 'payment' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center border-b border-zinc-200 pb-3">
                      <h4 className="text-lg font-black text-zinc-900 flex items-center gap-2 uppercase tracking-tight">
                        <CreditCard className="w-5 h-5 text-black" />
                        Saved Payment Cards
                      </h4>
                      {!isAddingCard && (
                        <button
                          onClick={() => setIsAddingCard(true)}
                          className="bg-black hover:bg-zinc-800 text-white text-[10px] font-black uppercase tracking-wider px-3.5 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add New Card
                        </button>
                      )}
                    </div>

                    {/* Add Card form */}
                    {isAddingCard && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="bg-zinc-50 border border-zinc-200 rounded-2xl p-5 space-y-4"
                      >
                        <h5 className="text-xs font-black uppercase tracking-wider text-zinc-900 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Link New Card
                        </h5>
                        
                        <form onSubmit={handleAddCard} className="space-y-4 text-xs">
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="space-y-1.5">
                              <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">Card Number (16-digits)</label>
                              <input
                                type="text"
                                required
                                maxLength={19}
                                value={newCardNumber}
                                onChange={(e) => {
                                  const raw = e.target.value.replace(/\D/g, '');
                                  const formatted = raw.match(/.{1,4}/g)?.join(' ') || raw;
                                  setNewCardNumber(formatted.slice(0, 19));
                                }}
                                placeholder="4111 2222 3333 4444"
                                className="w-full bg-white border border-zinc-300 rounded-xl px-3 py-2 font-mono font-bold focus:ring-1 focus:ring-black focus:outline-none"
                              />
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">Cardholder Name</label>
                              <input
                                type="text"
                                required
                                value={newCardHolder}
                                onChange={(e) => setNewCardHolder(e.target.value)}
                                placeholder="HASSAN KHAN"
                                className="w-full bg-white border border-zinc-300 rounded-xl px-3 py-2 font-bold focus:ring-1 focus:ring-black focus:outline-none"
                              />
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">Expiration Date (MM/YY)</label>
                              <input
                                type="text"
                                required
                                maxLength={5}
                                value={newCardExpiry}
                                onChange={(e) => {
                                  let val = e.target.value;
                                  if (val.length === 2 && !val.includes('/')) {
                                    val += '/';
                                  }
                                  setNewCardExpiry(val);
                                }}
                                placeholder="12/29"
                                className="w-full bg-white border border-zinc-300 rounded-xl px-3 py-2 font-mono font-bold focus:ring-1 focus:ring-black focus:outline-none"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="space-y-1.5">
                              <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">Card Type</label>
                              <select
                                value={newCardType}
                                onChange={(e: any) => setNewCardType(e.target.value)}
                                className="w-full bg-white border border-zinc-300 rounded-xl px-3 py-2 font-bold focus:ring-1 focus:ring-black focus:outline-none"
                              >
                                <option value="Visa">Visa</option>
                                <option value="Mastercard">Mastercard</option>
                                <option value="Amex">American Express</option>
                              </select>
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">Card Style</label>
                              <select
                                value={newCardStyle}
                                onChange={(e: any) => setNewCardStyle(e.target.value)}
                                className="w-full bg-white border border-zinc-300 rounded-xl px-3 py-2 font-bold focus:ring-1 focus:ring-black focus:outline-none"
                              >
                                <option value="gold">Saddle Gold</option>
                                <option value="black">Deep Onyx</option>
                                <option value="burgundy">Rosewood</option>
                              </select>
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-[10px] uppercase font-black tracking-wider text-zinc-500">Issuing Bank</label>
                              <input
                                type="text"
                                value={newCardBank}
                                onChange={(e) => setNewCardBank(e.target.value)}
                                placeholder="e.g. Angel Premium Reserve"
                                className="w-full bg-white border border-zinc-300 rounded-xl px-3 py-2 font-bold focus:ring-1 focus:ring-black focus:outline-none"
                              />
                            </div>
                          </div>

                          <div className="flex justify-end gap-2 pt-2">
                            <button
                              type="button"
                              onClick={() => setIsAddingCard(false)}
                              className="bg-transparent hover:bg-zinc-200 text-zinc-600 font-black px-4 py-2 rounded-lg text-xs uppercase cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="bg-black hover:bg-zinc-800 text-white font-black px-5 py-2 rounded-lg text-xs uppercase transition-colors cursor-pointer"
                            >
                              Link Card
                            </button>
                          </div>
                        </form>
                      </motion.div>
                    )}

                    {/* List of cards */}
                    {savedCards.length === 0 ? (
                      <div className="text-center py-10 bg-zinc-50 rounded-2xl border border-dashed border-zinc-300">
                        <p className="text-xs text-zinc-500 font-medium">No saved credit cards. Add a card above.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {savedCards.map((card) => (
                          <div key={card.id} className="flex flex-col justify-between">
                            <div className={`p-6 rounded-2xl h-44 flex flex-col justify-between shadow-md relative overflow-hidden ${getCardStyleClass(card.cardStyle)}`}>
                              <div className="flex justify-between items-start">
                                <div>
                                  <span className="text-[8px] uppercase tracking-widest text-zinc-300 block">{card.bankName}</span>
                                  <span className="text-[10px] font-black uppercase tracking-wide text-white">ANGEL PREFERRED</span>
                                </div>
                                <span className="font-sans italic font-black text-xs tracking-wide bg-white/20 px-2.5 py-0.5 rounded-full border border-white/20">{card.cardType}</span>
                              </div>

                              <p className="font-mono text-base font-bold tracking-widest text-center py-2 text-white">{card.cardNumber}</p>

                              <div className="flex justify-between items-end text-white">
                                <div>
                                  <p className="text-[8px] uppercase text-zinc-400 tracking-wider font-bold">Cardholder</p>
                                  <p className="text-[11px] font-black tracking-wide">{card.cardHolder}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-[8px] uppercase text-zinc-400 tracking-wider font-bold">Expires</p>
                                  <p className="text-[11px] font-black">{card.expiry}</p>
                                </div>
                              </div>
                            </div>

                            <div className="flex justify-between items-center px-2 py-2 mt-1 text-xs">
                              <span className="text-zinc-500 flex items-center gap-1.5 text-[10px] font-bold">
                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> SSL Sandbox Encrypted
                              </span>
                              <button
                                type="button"
                                onClick={() => handleDeleteCard(card.id)}
                                className="text-rose-600 hover:text-rose-800 font-black uppercase tracking-wider text-[10px] flex items-center gap-1 cursor-pointer transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" /> Remove
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>
  );
}
