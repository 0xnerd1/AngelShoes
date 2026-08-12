import React, { useState, useRef, useEffect } from 'react';
import { Search, ShoppingBag, Heart, LogOut, Menu, X, ChevronDown, ChevronRight, Sparkles, User } from 'lucide-react';
import { CartItem, User as UserType } from '../types';
import Marquee from './Marquee';

export const WEBSITE_CATEGORIES = [
  { key: 'All', label: 'All Footwear', subtitle: 'Complete footwear catalog' },
  { key: 'Formal', label: 'Royal & Formal', subtitle: 'Royal oxfords, dress & luxury leather' },
  { key: 'Running', label: 'Running & Jogging', subtitle: 'High-propulsion marathon & trail runners' },
  { key: 'Casual', label: 'Casual Sneakers', subtitle: 'Street style, canvas & daily sneakers' },
  { key: 'Sports', label: 'Sports & Training', subtitle: 'Basketball, court & athletic shoes' },
  { key: 'Walking', label: 'Walking & Comfort', subtitle: 'Orthotic, anatomical & health footwear' },
  { key: 'Boots', label: 'Boots & Heritage', subtitle: 'Rugged leather & outdoor boots' },
  { key: 'Loafers', label: 'Loafers & Slip-ons', subtitle: 'Handcrafted Italian leather loafers' },
  { key: 'Sandals', label: 'Sandals & Slides', subtitle: 'Open-toe anatomical comfort sandals' }
];

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  cart: CartItem[];
  wishlist: string[];
  currentUser: UserType | null;
  onLogout: () => void;
  onSearch: (query: string) => void;
  selectedCategory?: string;
  onSelectCategory?: (category: string) => void;
}

export default function Header({
  currentPage,
  setCurrentPage,
  cart,
  wishlist,
  currentUser,
  onLogout,
  onSearch,
  selectedCategory = 'All',
  onSelectCategory
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const dropdownTimeout = useRef<NodeJS.Timeout | null>(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchVal.trim()) return;
    onSearch(searchVal.trim());
    setCurrentPage('shop');
  };

  const handleCategoryClick = (catKey: string) => {
    if (onSelectCategory) {
      onSelectCategory(catKey);
    }
    setCurrentPage('shop');
    setDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  const handleMouseEnterProducts = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setDropdownOpen(true);
  };

  const handleMouseLeaveProducts = () => {
    dropdownTimeout.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 200);
  };

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Products' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact Us' },
    { id: 'track', label: 'Track Order' }
  ];

  return (
    <header className="sticky top-0 z-50 font-sans shadow-sm">
      
      {/* Top Moving Marquee Bar */}
      <div className="bg-[#281c12] text-[#f7f1e5] text-[11px] font-semibold py-2 overflow-hidden border-b border-[#3b2a1a] select-none">
        <Marquee speed={35}>
          <div className="flex items-center shrink-0 pr-4">
            <span className="text-[#f7f1e5]">Free shipping on all orders over $80</span>
            <span className="text-[#d09b68] mx-4">✦</span>
            <span className="text-[#f7f1e5]">Use code ANGEL15 for 15% off your first order</span>
            <span className="text-[#d09b68] mx-4">✦</span>
            <span className="text-[#f7f1e5]">Handcrafted since 1994 · Boston, MA</span>
            <span className="text-[#d09b68] mx-4">✦</span>
            <span className="text-[#f7f1e5]">New Italian Leather Collection — Now Available</span>
            <span className="text-[#d09b68] mx-4">✦</span>
          </div>
        </Marquee>
      </div>

      {/* Main Navbar - Warm Cream Theme */}
      <nav className="bg-[#fcfaf7] border-b border-[#e8dfd3] text-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
            
            {/* Left Section: Professional Footwear Brand Logo */}
            <div 
              className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group select-none shrink-0" 
              onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }}
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-[#3b2716] via-[#281c12] to-[#1a120b] border border-[#d09b68]/40 text-[#f7f1e5] rounded-xl flex items-center justify-center shadow-sm group-hover:border-[#d09b68] group-hover:scale-105 transition-all shrink-0">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#d09b68]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  {/* Winged Luxury Serif Monogram A */}
                  <path d="M12 3.5L4.5 19.5h3.8l1.7-4h4l1.7 4h3.8L12 3.5z" />
                  <path d="M10.8 12.5h2.4" strokeWidth="1.8" />
                  <path d="M7 8.5c1.8-1 3.2-1 5-1s3.2 0 5 1" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <div className="shrink-0">
                <h1 className="font-['Playfair_Display',Georgia,serif] text-xl sm:text-2xl lg:text-[26px] tracking-wider text-[#1c1917] flex items-center gap-1.5 leading-none select-none">
                  <span className="font-extrabold tracking-widest text-[#1c1917]">ANGEL</span>
                  <span className="text-[#b87a43] font-semibold italic tracking-wide text-[0.92em]">SHOES</span>
                </h1>
              </div>
            </div>

            {/* Middle Section: Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-4 lg:gap-8 font-semibold text-xs lg:text-sm tracking-normal shrink-0">
              {navLinks.map((link) => {
                if (link.id === 'shop') {
                  return (
                    <div
                      key={link.id}
                      className="relative py-4"
                      onMouseEnter={handleMouseEnterProducts}
                      onMouseLeave={handleMouseLeaveProducts}
                    >
                      <button
                        onClick={() => handleCategoryClick('All')}
                        className={`transition-colors duration-200 py-1.5 cursor-pointer relative font-medium whitespace-nowrap flex items-center gap-1 ${
                          currentPage === 'shop'
                            ? 'text-[#1c1917] font-black'
                            : 'text-zinc-600 hover:text-[#b87a43]'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${dropdownOpen ? 'rotate-180 text-[#b87a43]' : 'text-zinc-400'}`} />
                        {currentPage === 'shop' && (
                          <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#b87a43] rounded-full" />
                        )}
                      </button>

                      {/* Dropdown Menu for Categories */}
                      {dropdownOpen && (
                        <div className="absolute top-full -left-4 w-72 bg-white border border-zinc-200/90 rounded-xl shadow-lg p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                          <div className="px-3 py-1.5 border-b border-zinc-100 mb-1 flex items-center justify-between">
                            <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400">Categories</span>
                            <span className="text-[10px] text-zinc-400">Click to filter</span>
                          </div>

                          <div className="space-y-0.5">
                            {WEBSITE_CATEGORIES.map((cat) => {
                              const isSelected = selectedCategory === cat.key;
                              return (
                                <button
                                  key={cat.key}
                                  onClick={() => handleCategoryClick(cat.key)}
                                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                                    isSelected
                                      ? 'bg-stone-100 text-[#825838] font-bold'
                                      : 'hover:bg-stone-50 text-zinc-700 hover:text-zinc-900 font-medium'
                                  }`}
                                >
                                  <div>
                                    <p className="text-xs">{cat.label}</p>
                                    <p className="text-[10px] text-zinc-400 font-normal">{cat.subtitle}</p>
                                  </div>
                                  <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-[#825838]' : 'text-zinc-300'}`} />
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <button
                    key={link.id}
                    onClick={() => setCurrentPage(link.id)}
                    className={`transition-colors duration-200 py-1.5 cursor-pointer relative font-medium whitespace-nowrap ${
                      currentPage === link.id
                        ? 'text-[#1c1917] font-black'
                        : 'text-zinc-600 hover:text-[#b87a43]'
                    }`}
                  >
                    {link.label}
                    {currentPage === link.id && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#b87a43] rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Side Controls */}
            <div className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
              
              {/* Search Input */}
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="Search catalog..."
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  className="w-28 sm:w-36 lg:w-48 focus:w-40 lg:focus:w-56 bg-[#f2ebd9]/60 border border-[#dfd5c3] text-zinc-900 placeholder-zinc-500 rounded-xl py-2 pl-3.5 pr-8 text-xs font-medium focus:outline-none focus:bg-white focus:border-[#b87a43] focus:ring-1 focus:ring-[#b87a43] transition-all"
                />
                <button type="submit" className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-black cursor-pointer p-0.5">
                  <Search className="w-3.5 h-3.5 text-zinc-600" />
                </button>
              </form>

              {/* Wishlist */}
              <button
                onClick={() => setCurrentPage('wishlist')}
                className="p-2.5 rounded-xl border border-[#e2d8c8] bg-[#f5ede0]/50 text-zinc-800 hover:bg-[#e2d8c8] transition-colors relative cursor-pointer"
                title="Wishlist"
              >
                <Heart className="w-4 h-4" fill={wishlist.length > 0 ? '#b87a43' : 'none'} color={wishlist.length > 0 ? '#b87a43' : 'currentColor'} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#7a4f2a] text-white text-[9px] flex items-center justify-center rounded-full font-black shadow-xs">
                    {wishlist.length}
                  </span>
                )}
              </button>

              {/* Cart */}
              <button
                onClick={() => setCurrentPage('cart')}
                className="p-2.5 rounded-xl border border-[#e2d8c8] bg-[#f5ede0]/50 text-zinc-800 hover:bg-[#e2d8c8] transition-colors relative cursor-pointer"
                title="Shopping Bag"
              >
                <ShoppingBag className="w-4 h-4" />
                {totalCartItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#7a4f2a] text-white text-[9px] flex items-center justify-center rounded-full font-black shadow-xs">
                    {totalCartItems}
                  </span>
                )}
              </button>

              {/* User Account / Profile - ONLY ICON */}
              {currentUser ? (
                <div className="flex items-center gap-1.5 pl-2 border-l border-[#e2d8c8]">
                  <button 
                    type="button"
                    onClick={() => setCurrentPage(currentUser.role === 'admin' ? 'admin' : 'profile')}
                    className="w-9 h-9 rounded-xl bg-[#281c12] text-[#f7f1e5] hover:bg-[#7a4f2a] hover:text-white flex items-center justify-center text-xs font-black shadow-xs transition-all cursor-pointer group relative"
                    title={`${currentUser.name} - View Profile`}
                  >
                    <User className="w-4.5 h-4.5 stroke-[2.5]" />
                    {currentUser.role === 'admin' && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-full border-2 border-white" />
                    )}
                    {/* Hover Tooltip */}
                    <span className="absolute top-full mt-2 hidden group-hover:flex flex-col items-center z-50 pointer-events-none">
                      <span className="bg-[#281c12] text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-md shadow-md whitespace-nowrap border border-[#3b2a1a]">
                        {currentUser.role === 'admin' ? 'Admin Dashboard' : 'User Profile'}
                      </span>
                    </span>
                  </button>
                  <button
                    onClick={onLogout}
                    className="p-2 text-zinc-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                    title="Sign Out"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage('login')}
                    className="px-4 py-2 bg-[#281c12] hover:bg-[#422e1e] text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-sm"
                  >
                    Sign In
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Controls */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={() => setCurrentPage('cart')}
                className="p-2 text-zinc-800 relative cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5 text-black" />
                {totalCartItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-black text-[#FFCC00] text-[9px] flex items-center justify-center rounded-full font-black">
                    {totalCartItems}
                  </span>
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-zinc-800 hover:bg-zinc-100 rounded-lg cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-6 h-6 text-black" /> : <Menu className="w-6 h-6 text-black" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Menu Panel */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-zinc-200 px-4 pt-4 pb-6 space-y-4 bg-white text-zinc-900">
            <form onSubmit={(e) => { handleSearchSubmit(e); setMobileMenuOpen(false); }} className="relative">
              <input
                type="text"
                placeholder="Search catalog..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="w-full bg-zinc-100 border border-zinc-200 text-zinc-900 rounded-xl py-2 pl-4 pr-10 text-xs font-semibold"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-black cursor-pointer">
                <Search className="w-4 h-4" />
              </button>
            </form>

            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                if (link.id === 'shop') {
                  return (
                    <div key={link.id} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => { handleCategoryClick('All'); setMobileMenuOpen(false); }}
                          className={`flex-1 text-left py-2.5 px-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                            currentPage === 'shop' ? 'bg-[#1a120b] text-[#f7f1e5] font-bold' : 'text-zinc-700 hover:bg-zinc-100'
                          }`}
                        >
                          Products
                        </button>
                        <button
                          onClick={() => setMobileCategoriesOpen(!mobileCategoriesOpen)}
                          className="p-2.5 text-zinc-600 hover:text-black cursor-pointer"
                          title="Toggle Categories"
                        >
                          <ChevronDown className={`w-4 h-4 transition-transform ${mobileCategoriesOpen ? 'rotate-180 text-[#825838]' : ''}`} />
                        </button>
                      </div>

                      {/* Expanded Mobile Category Breadcrumb List */}
                      {mobileCategoriesOpen && (
                        <div className="pl-4 pr-2 py-2 space-y-1 bg-[#fcfaf7] border border-[#e2d8c8] rounded-xl my-1">
                          <p className="text-[10px] uppercase font-black tracking-widest text-[#825838] px-2 py-1">Categories</p>
                          {WEBSITE_CATEGORIES.map((cat) => (
                            <button
                              key={cat.key}
                              onClick={() => handleCategoryClick(cat.key)}
                              className={`w-full text-left py-2 px-3.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                                selectedCategory === cat.key && currentPage === 'shop'
                                  ? 'bg-[#1a120b] text-[#d09b68] font-bold'
                                  : 'text-zinc-700 hover:bg-[#f2ebd9]/70'
                              }`}
                            >
                              <span>{cat.label}</span>
                              <ChevronRight className="w-3 h-3 text-zinc-400" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <button
                    key={link.id}
                    onClick={() => { setCurrentPage(link.id); setMobileMenuOpen(false); }}
                    className={`text-left py-2.5 px-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                      currentPage === link.id ? 'bg-black text-white font-bold' : 'text-zinc-700 hover:bg-zinc-100'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
              <button
                onClick={() => { setCurrentPage('wishlist'); setMobileMenuOpen(false); }}
                className="text-left py-2.5 px-3 rounded-lg text-sm font-semibold flex items-center gap-2 text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
              >
                <Heart className="w-4 h-4 text-amber-500" fill={wishlist.length > 0 ? '#f59e0b' : 'none'} />
                Wishlist ({wishlist.length})
              </button>
            </div>

            <div className="pt-4 border-t border-zinc-200">
              {currentUser ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 px-3">
                    <div className="w-8 h-8 rounded-lg bg-black text-[#FFCC00] flex items-center justify-center text-xs font-black">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-zinc-900">{currentUser.name}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => { setCurrentPage(currentUser.role === 'admin' ? 'admin' : 'profile'); setMobileMenuOpen(false); }}
                      className="py-2.5 text-center bg-black text-white text-xs font-extrabold uppercase rounded-lg shadow-sm cursor-pointer"
                    >
                      Profile Dashboard
                    </button>
                    <button
                      onClick={() => { onLogout(); setMobileMenuOpen(false); }}
                      className="py-2.5 text-center bg-rose-50 text-rose-600 text-xs font-extrabold uppercase rounded-lg border border-rose-200 cursor-pointer"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <button
                    onClick={() => { setCurrentPage('login'); setMobileMenuOpen(false); }}
                    className="w-full py-2.5 text-center bg-black text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm cursor-pointer"
                  >
                    Sign In
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

