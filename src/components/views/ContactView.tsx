import React, { useState } from 'react';
import { Mail, Phone, MapPin, Building2, Send, Sparkles } from 'lucide-react';
import CustomSelect from '../CustomSelect';

interface ContactViewProps {
  onShowNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

export default function ContactView({ onShowNotification }: ContactViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Product Inquiry');
  const [message, setMessage] = useState('');
  const [ticketId, setTicketId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    // Simulate ticket creation
    const generatedId = 'TKT-' + Math.floor(10000 + Math.random() * 90000) + '-AS';
    setTicketId(generatedId);
    onShowNotification(`Inquiry received. Support ticket ${generatedId} created.`, 'success');

    // Reset inputs
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="bg-[#faf8f5] text-zinc-900 font-sans min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="border-b border-zinc-200/80 pb-6 mb-10">
          <div className="inline-flex items-center gap-1.5 bg-[#3b2716] text-[#d09b68] px-3.5 py-1 rounded-full mb-2 border border-[#d09b68]/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="font-bold text-[10px] uppercase tracking-widest block">Concierge Support</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[#1a120b] uppercase tracking-tight">Contact & Concierge</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact Channels & Location (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-zinc-200/80 shadow-xs space-y-6">
              <h3 className="text-xl font-extrabold text-[#1a120b] uppercase tracking-tight">Reach Out Directly</h3>
              <p className="text-xs text-zinc-600 leading-relaxed font-medium">
                Do you have a question regarding sizes, contour fitting, orthotics alignment, or order shipping? Our dedicated concierge team is here to assist.
              </p>

              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="p-2.5 bg-[#3b2716] text-[#d09b68] rounded-xl shadow-xs border border-[#d09b68]/20">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Concierge Hotline</h4>
                    <p className="text-xs font-extrabold text-[#1a120b] mt-0.5">+1 (555) 902-1200</p>
                    <p className="text-[10px] text-zinc-500 font-medium">Mon - Fri: 9:00 AM - 6:00 PM EST</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2.5 bg-[#3b2716] text-[#d09b68] rounded-xl shadow-xs border border-[#d09b68]/20">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Support Inbox</h4>
                    <p className="text-xs font-extrabold text-[#1a120b] mt-0.5">concierge@angelshoes.com</p>
                    <p className="text-[10px] text-zinc-500 font-medium">Average response: within 4 hours</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2.5 bg-[#3b2716] text-[#d09b68] rounded-xl shadow-xs border border-[#d09b68]/20">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Boston HQ</h4>
                    <p className="text-xs font-extrabold text-[#1a120b] mt-0.5">704 Serenity Ridge, Suite 100</p>
                    <p className="text-[10px] text-zinc-500 font-medium">Boston, MA 02115, USA</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Aesthetic vector map card */}
            <div className="bg-gradient-to-br from-[#281c12] via-[#1a120b] to-[#110b07] text-white p-8 rounded-2xl space-y-4 border border-[#3b2716] shadow-xl relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-12 translate-x-6">
                <Building2 className="w-56 h-56 text-white" />
              </div>
              
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#d09b68]">Headquarters Location</h4>
              <div className="border border-[#3b2716] rounded-xl bg-[#110b07] p-6 text-center text-xs relative select-none z-10">
                <div className="w-12 h-12 bg-[#281c12] text-[#d09b68] border border-[#d09b68]/30 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Building2 className="w-6 h-6" />
                </div>
                <p className="font-extrabold text-sm text-white uppercase tracking-wider">Boston Executive Center</p>
                <p className="text-[11px] text-zinc-400 mt-0.5">704 Serenity Ridge, Boston, MA</p>
                <div className="mt-4 text-[10px] uppercase tracking-widest font-mono text-[#d09b68]">
                  [ 42.3601° N, 71.0589° W ]
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Inquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-zinc-200/80 shadow-xs">
              
              {ticketId ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 bg-[#3b2716] text-[#d09b68] border border-[#d09b68]/30 rounded-full flex items-center justify-center mx-auto text-2xl font-extrabold shadow-lg">
                    ✓
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#1a120b] uppercase tracking-tight">Message Received</h3>
                  <p className="text-xs text-zinc-600 max-w-sm mx-auto leading-relaxed font-medium">
                    Your inquiry has been logged in our priority queue. A designated footwear specialist will review your request shortly.
                  </p>
                  <div className="bg-[#fcfaf7] px-4 py-3 rounded-xl border border-zinc-200/80 inline-block font-mono text-xs text-[#1a120b] font-extrabold">
                    TICKET REFERENCE: {ticketId}
                  </div>
                  <div>
                    <button
                      onClick={() => setTicketId(null)}
                      className="mt-4 text-xs font-bold uppercase tracking-wider text-[#825838] underline cursor-pointer hover:text-[#6e472a]"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-xl font-extrabold text-[#1a120b] uppercase tracking-tight mb-4">Send a Message</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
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
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Phone Number (optional)</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#fcfaf7] border border-zinc-300/80 rounded-xl px-3.5 py-2.5 text-xs text-zinc-900 font-semibold focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Inquiry Topic</label>
                      <CustomSelect
                        value={subject}
                        onChange={(val) => setSubject(val)}
                        options={[
                          { value: "Product Inquiry", label: "Product & Sizes Inquiry" },
                          { value: "Custom Order", label: "Custom Orthotic Guidance" },
                          { value: "Shipping Care", label: "Courier & Shipping Status" },
                          { value: "Bulk Order", label: "Wholesale / Corporate Inquiry" },
                        ]}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Your Message *</label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-[#fcfaf7] border border-zinc-300/80 rounded-xl px-3.5 py-2.5 text-xs text-zinc-900 font-semibold focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#825838] hover:bg-[#6e472a] text-white py-3.5 px-4 text-xs font-bold uppercase tracking-widest transition-all rounded-xl shadow-md cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" /> Send Inquiry Message
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
