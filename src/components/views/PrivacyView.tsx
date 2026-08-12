import React from 'react';
import { ShieldCheck, Lock, Eye, FileText, Database, UserCheck, Mail, Sparkles } from 'lucide-react';

export default function PrivacyView() {
  const highlights = [
    {
      title: 'Zero Third-Party Sale',
      desc: 'We never sell, lease, or monetize your personal details or shopping habits to external advertising networks.',
      icon: ShieldCheck
    },
    {
      title: 'PCI-DSS Level 1 Security',
      desc: 'All payment processing is handled through tokenized, tier-1 encrypted gateways with zero raw card retention.',
      icon: Lock
    },
    {
      title: 'User Access & Erasure',
      desc: 'You maintain absolute authority to request export or complete deletion of your account history at any moment.',
      icon: UserCheck
    }
  ];

  const policySections = [
    {
      id: 'collection',
      title: '1. Information Collection & Purpose',
      icon: Database,
      content: [
        'When you engage with the ANGEL SHOES concierge platform, create an account, or complete an order, we collect specific personal identifiers required to fulfill our luxury service standards.',
        'This information includes your full legal name, shipping and billing addresses, email address, direct telephone contact, sizing preferences, and postural feedback submitted during fit consultations.',
        'We automatically log technical telemetry such as IP addresses, browser engine metadata, and localized interaction metrics to optimize application speed, render quality, and security integrity.'
      ]
    },
    {
      id: 'usage',
      title: '2. Strategic Use of Information',
      icon: Eye,
      content: [
        'Order Fulfillment & Delivery: Processing orders, dispatching express freight shipments, and transmitting real-time tracking updates.',
        'Postural Recommendation Engine: Analyzing sizing records and customer fit feedback to provide customized footwear advice.',
        'Fraud Prevention & Account Safeguards: Verifying checkout transactions against unauthorized usage patterns to protect your financial security.',
        'Concierge Communication: Sending order receipts, dispatch confirmations, and optional private invitations to new archive drops.'
      ]
    },
    {
      id: 'security',
      title: '3. Encryption & Payment Isolation',
      icon: Lock,
      content: [
        'Security is foundational to our brand heritage. All communications between your browser and our infrastructure are encrypted using TLS 1.3 protocols with 256-bit AES algorithms.',
        'Credit card credentials, bank account numbers, and sensitive payment tokens are never stored directly on ANGEL SHOES servers. Payment authorizations are processed via PCI-DSS Level 1 certified partners.',
        'Access to personal database records is restricted exclusively to authorized customer care personnel under strict multi-factor authentication and confidentiality agreements.'
      ]
    },
    {
      id: 'cookies',
      title: '4. Cookies, Session Memory & Storage',
      icon: FileText,
      content: [
        'ANGEL SHOES utilizes functional client-side storage technologies (including browser local storage and essential session cookies) to maintain your shopping bag items, wishlist selections, user authentication, and interface theme choices.',
        'We do not deploy intrusive third-party cross-site tracking cookies. Essential cookies ensure seamless checkout continuity and personalized session preferences.'
      ]
    },
    {
      id: 'rights',
      title: '5. Your Legal Rights & Data Subject Requests',
      icon: UserCheck,
      content: [
        'Right to Access: You have the right to request a complete copy of all personal records associated with your account.',
        'Right to Rectification: You may update or correct inaccurate address books, phone numbers, or profile details at any time via your account portal.',
        'Right to Erasure (The Right to Be Forgotten): Upon written request, we will permanently purge your personal account records from our active databases, subject only to legally mandated tax and invoice retention obligations.'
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
            <span>Confidentiality Guarantee</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a120b] uppercase tracking-tight">Privacy Policy & Data Ethics</h2>
          <p className="text-xs sm:text-sm text-zinc-600 max-w-xl mx-auto leading-relaxed font-medium">
            Your privacy is as meticulously guarded as our handcrafted leather standards. Learn how we safeguard your personal data, payment details, and shopping experience.
          </p>
          <div className="text-[11px] text-[#825838] font-mono font-bold uppercase pt-2">
            Effective Date: January 1, 2026 | Version 3.4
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

      {/* Detailed Policy Sections */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
        {policySections.map((sec) => {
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

      {/* Data Protection Officer Contact */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-[#281c12] via-[#1a120b] to-[#110b07] text-white rounded-2xl p-8 sm:p-10 border border-[#3b2716] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-[#d09b68]/20 text-[#d09b68] px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest border border-[#d09b68]/30">
              <Mail className="w-3 h-3" /> Data Protection Officer
            </div>
            <h4 className="text-xl font-extrabold uppercase tracking-tight text-white">Have Questions About Your Data?</h4>
            <p className="text-xs text-zinc-300 font-medium max-w-md">
              Our dedicated compliance team is available to handle data export requests, privacy inquiries, and deletion authorizations within 24 hours.
            </p>
          </div>
          <a
            href="mailto:privacy@angelshoes.com"
            className="bg-[#825838] hover:bg-[#6e472a] text-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md shrink-0 border border-[#d09b68]/30"
          >
            Contact Privacy Officer
          </a>
        </div>
      </section>

    </div>
  );
}
