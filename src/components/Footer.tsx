import React, { useState } from 'react';
import { Layers, Mail, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
  onShowNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

export default function Footer({ setCurrentPage, onShowNotification }: FooterProps) {
  const [email, setEmail] = useState('');
  const [signedUp, setSignedUp] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      onShowNotification('Please enter a valid email address.', 'error');
      return;
    }
    setSignedUp(true);
    onShowNotification('Thank you for subscribing! Enjoy 15% off with code ANGEL15.', 'success');
    setEmail('');
    
    // Auto reset after 4 seconds so it doesn't stay permanently shown
    setTimeout(() => {
      setSignedUp(false);
    }, 4000);
  };

  return (
    <footer className="bg-[#1a120b] text-[#f7f1e5] pt-16 pb-12 border-t border-[#2d2015] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand & Tagline */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#3b2716] via-[#281c12] to-[#1a120b] border border-[#d09b68]/40 rounded-xl flex items-center justify-center text-white shadow-sm shrink-0">
              <svg className="w-6 h-6 text-[#d09b68]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3.5L4.5 19.5h3.8l1.7-4h4l1.7 4h3.8L12 3.5z" />
                <path d="M10.8 12.5h2.4" strokeWidth="1.8" />
                <path d="M7 8.5c1.8-1 3.2-1 5-1s3.2 0 5 1" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <h3 className="font-['Playfair_Display',Georgia,serif] text-xl tracking-wider text-white flex items-center gap-1.5 leading-none select-none">
                <span className="font-extrabold tracking-widest text-white">ANGEL</span>
                <span className="text-[#d09b68] font-semibold italic tracking-wide text-[0.92em]">SHOES</span>
              </h3>
            </div>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed font-medium">
            Anatomical posture support meets exquisite aesthetic luxury. Curated premium footwear engineered using the finest natural, eco-friendly materials.
          </p>
        </div>

        {/* Quick Nav Links */}
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-[#f7f1e5] mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#d09b68] rounded-full"></span> QUICK LINKS
          </h4>
          <ul className="space-y-2.5 text-xs font-semibold">
            <li>
              <button onClick={() => setCurrentPage('shop')} className="hover:text-[#d09b68] transition-colors cursor-pointer text-zinc-400 text-left">
                Shop Footwear Catalog
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage('about')} className="hover:text-[#d09b68] transition-colors cursor-pointer text-zinc-400 text-left">
                Our Craftsmanship & Heritage
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage('contact')} className="hover:text-[#d09b68] transition-colors cursor-pointer text-zinc-400 text-left">
                Concierge Contact & Store
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage('track')} className="hover:text-[#d09b68] transition-colors cursor-pointer text-zinc-400 text-left">
                Track Order Shipment
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage('privacy')} className="hover:text-[#d09b68] transition-colors cursor-pointer text-zinc-400 text-left">
                Privacy Policy & Ethics
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage('terms')} className="hover:text-[#d09b68] transition-colors cursor-pointer text-zinc-400 text-left">
                Terms of Service & Standards
              </button>
            </li>
          </ul>
        </div>

        {/* Support Details */}
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-[#f7f1e5] mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#d09b68] rounded-full"></span> CUSTOMER CARE
          </h4>
          <ul className="space-y-2.5 text-xs text-zinc-400 font-medium">
            <li>
              <span className="block font-bold text-zinc-200">Concierge Flagship:</span>
              704 Serenity Ridge, Boston, MA
            </li>
            <li>
              <span className="block font-bold text-zinc-200">Direct Support Line:</span>
              +1 (555) 902-1200 (Mon - Fri)
            </li>
            <li>
              <span className="block font-bold text-zinc-200">Email Assistance:</span>
              support@angelshoes.com
            </li>
          </ul>
        </div>

        {/* Newsletter Box */}
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-[#f7f1e5] mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#d09b68] rounded-full"></span> 15% WELCOME OFFER
          </h4>
          <p className="text-xs text-zinc-400 leading-relaxed mb-3 font-medium">
            Subscribe to receive confidential private archive invitations & 15% off your initial purchase.
          </p>

          {signedUp ? (
            <div className="bg-emerald-950/80 border border-emerald-800 p-3 rounded-xl flex items-center gap-2 text-emerald-300">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
              <span className="text-xs font-extrabold">Subscribed! Use code ANGEL15</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#24180e] border border-[#3d2a1b] rounded-xl py-2.5 px-3 pl-8 text-xs text-white placeholder-zinc-500 font-semibold focus:outline-none focus:border-[#d09b68] focus:ring-1 focus:ring-[#d09b68]"
                />
                <Mail className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
              </div>
              <button
                type="submit"
                className="w-full bg-[#d09b68] hover:bg-[#e2a873] text-[#1a120b] font-black text-xs uppercase tracking-widest py-2.5 rounded-xl transition-all cursor-pointer shadow-md"
              >
                CLAIM OFFER
              </button>
            </form>
          )}
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-[#2d2015] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500 font-medium">
        <p>© 2026 Angel Shoes Inc. All Rights Reserved. Engineered for ergonomic postural balance.</p>
        <div className="flex gap-6">
          <button onClick={() => setCurrentPage('privacy')} className="hover:text-zinc-300 cursor-pointer bg-transparent border-0 p-0 text-inherit text-[11px] font-medium">Privacy Policy</button>
          <button onClick={() => setCurrentPage('terms')} className="hover:text-zinc-300 cursor-pointer bg-transparent border-0 p-0 text-inherit text-[11px] font-medium">Terms of Service</button>
        </div>
      </div>
    </footer>
  );
}
