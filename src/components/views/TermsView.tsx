import React from 'react';
import { Scale, ShieldCheck, Truck, RefreshCw, Sparkles, FileText, Award, HelpCircle } from 'lucide-react';

export default function TermsView() {
  const highlights = [
    {
      title: '30-Day Comfort Warranty',
      desc: 'Test your footwear on real terrain for 30 full days. If postural balance is not achieved, return for full exchange.',
      icon: Award
    },
    {
      title: 'Handcrafted Authenticity',
      desc: 'Every pair features genuine full-grain leather, hand-stitched seams, and anatomical cork orthotic last foundations.',
      icon: ShieldCheck
    },
    {
      title: 'Express Global Logistics',
      desc: 'Complimentary insured freight on orders exceeding $100 with end-to-end tracking verification.',
      icon: Truck
    }
  ];

  const termsSections = [
    {
      id: 'agreement',
      title: '1. Agreement to Terms & Service Conditions',
      icon: Scale,
      content: [
        'By accessing, browsing, or placing an order on the ANGEL SHOES online flagship platform, you agree to be bound by these Terms of Service, along with our Privacy Policy and Return Guidelines.',
        'If you do not accept these conditions in full, you must refrain from utilizing our services or purchasing items from our catalog.',
        'We reserve the right to revise, update, or amend these terms at any time. Continued use of the platform following published changes constitutes explicit agreement to the updated terms.'
      ]
    },
    {
      id: 'products',
      title: '2. Product Specifications & Craftsmanship Standards',
      icon: Award,
      content: [
        'Each pair of ANGEL SHOES footwear is handcrafted in limited batches using natural full-grain leathers and organic vegetable-tanned suede.',
        'Due to the natural characteristics of premium hides, slight variations in grain texture, tone, and surface patina are natural markers of authenticity rather than manufacturing defects.',
        'We make every technical effort to display true product colorways and textures. However, monitor color calibrations and lighting variations may subtly alter visual perception on screen.'
      ]
    },
    {
      id: 'orders',
      title: '3. Pricing, Payments & Order Acceptance',
      icon: FileText,
      content: [
        'All prices are displayed in United States Dollars ($ USD) and exclude applicable state sales taxes or international customs duties unless explicitly stated at checkout.',
        'Placing an order constitutes an offer to purchase. ANGEL SHOES reserves the right to accept or decline any order for reasons including inventory stock depletion, billing verification discrepancies, or suspected fraudulent activity.',
        'Payment must be authorized in full via approved payment gateways (Credit Card, Debit Card, or Stripe payment tokens) at the time of order placement.'
      ]
    },
    {
      id: 'warranty',
      title: '4. 30-Day Ergonomic Wear Trial & Returns',
      icon: RefreshCw,
      content: [
        'We stand behind our anatomical orthotic designs with a 30-day trial guarantee. If your shoes do not provide expected postural comfort or proper size fit, you may initiate a return or exchange within 30 calendar days of receipt.',
        'To qualify for a full refund, returned items must include original box packaging, dust bags, and show no signs of severe outdoor pavement damage beyond reasonable indoor fit testing.',
        'Refunds are issued to the original payment method within 3 to 5 business days following warehouse inspection.'
      ]
    },
    {
      id: 'shipping',
      title: '5. Shipping, Customs & Freight Liabilities',
      icon: Truck,
      content: [
        'Orders are dispatched from our central warehouse within 24–48 business hours. Estimated delivery dates provided at checkout are estimates and subject to carrier conditions.',
        'International orders may be subject to local import duties, VAT, or brokerage fees levied by destination customs authorities. These charges are the responsibility of the recipient.',
        'ANGEL SHOES provides complimentary shipping insurance on all orders, covering transit loss or package damage prior to verified delivery scans.'
      ]
    },
    {
      id: 'ip',
      title: '6. Intellectual Property & Patent Protection',
      icon: ShieldCheck,
      content: [
        'All trademarks, brand logos, custom shoe lasts, anatomical sole molds, imagery, copy, and code displayed on this platform are the exclusive intellectual property of Angel Shoes Inc.',
        'Reproduction, distribution, or unauthorized commercial utilization of any brand assets or product designs without explicit written consent is strictly prohibited and protected under international IP law.'
      ]
    }
  ];

  return (
    <div className="bg-[#faf8f5] text-zinc-900 font-sans space-y-16 pb-16">
      
      {/* Hero Header */}
      <section className="bg-[#f4ede4] py-16 text-center border-b border-zinc-200/80">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#3b2716] text-[#d09b68] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-[#d09b68]/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Governance & Standards</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a120b] uppercase tracking-tight">Terms of Service & Usage Governance</h2>
          <p className="text-xs sm:text-sm text-zinc-600 max-w-xl mx-auto leading-relaxed font-medium">
            Clear, transparent commitments governing your purchases, warranty coverage, order handling, and brand guarantees.
          </p>
          <div className="text-[11px] text-[#825838] font-mono font-bold uppercase pt-2">
            Last Updated: January 1, 2026 | Document ID: TOS-2026-V1
          </div>
        </div>
      </section>

      {/* Highlights Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((h) => {
            const Icon = h.icon;
            return (
              <div key={h.title} className="bg-white p-6 rounded-2xl border border-zinc-200/80 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#3b2716] text-[#d09b68] flex items-center justify-center shadow-xs">
                  <Icon className="w-5 h-5 stroke-[2.5]" />
                </div>
                <h3 className="font-sans text-sm font-extrabold text-[#1a120b] uppercase tracking-tight">{h.title}</h3>
                <p className="text-xs text-zinc-600 leading-relaxed font-medium">{h.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Detailed Terms Sections */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
        {termsSections.map((sec) => {
          const Icon = sec.icon;
          return (
            <div key={sec.id} className="bg-white p-8 rounded-2xl border border-zinc-200/80 shadow-xs space-y-4">
              <div className="flex items-center gap-3 border-b border-zinc-100/80 pb-4">
                <div className="p-2 bg-[#f4ede4] text-[#825838] rounded-lg">
                  <Icon className="w-5 h-5 stroke-[2.5]" />
                </div>
                <h3 className="text-lg font-extrabold text-[#1a120b] uppercase tracking-tight">{sec.title}</h3>
              </div>
              <div className="space-y-3 text-xs sm:text-sm text-zinc-600 leading-relaxed font-medium">
                {sec.content.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* Support Card */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-[#281c12] via-[#1a120b] to-[#110b07] text-white rounded-2xl p-8 sm:p-10 border border-[#3b2716] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-[#d09b68]/20 text-[#d09b68] px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest border border-[#d09b68]/30">
              <HelpCircle className="w-3 h-3" /> Concierge Legal Support
            </div>
            <h4 className="text-xl font-extrabold uppercase tracking-tight text-white">Need Clarification on Terms?</h4>
            <p className="text-xs text-zinc-300 font-medium max-w-md">
              Our customer experience leadership team is ready to assist with sizing exchanges, order policies, or warranty terms.
            </p>
          </div>
          <a
            href="mailto:legal@angelshoes.com"
            className="bg-[#825838] hover:bg-[#6e472a] text-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md shrink-0 border border-[#d09b68]/30"
          >
            Email Legal Concierge
          </a>
        </div>
      </section>

    </div>
  );
}
