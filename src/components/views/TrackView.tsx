import React, { useState } from 'react';
import { Order, Product } from '../../types';
import { Search, MapPin, Clock, Truck, CheckCircle2, Sparkles } from 'lucide-react';

interface TrackViewProps {
  orders: Order[];
  products: Product[];
}

export default function TrackView({ orders, products }: TrackViewProps) {
  const [searchOrderId, setSearchOrderId] = useState('');
  const [trackedOrder, setTrackedOrder] = useState<Order | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setTrackedOrder(null);

    const match = orders.find(
      (o) => o.id.trim().toUpperCase() === searchOrderId.trim().toUpperCase()
    );

    if (match) {
      setTrackedOrder(match);
    } else {
      setErrorMsg('No active order found with that reference. Try ORD-99201-AS or ORD-88120-AS.');
    }
  };

  const getStatusStepIndex = (status: string) => {
    if (status === 'Pending') return 0;
    if (status === 'Processing') return 1;
    if (status === 'Shipped') return 2;
    if (status === 'Delivered') return 3;
    return -1;
  };

  const steps = [
    { title: 'Order Placed', desc: 'Received & authenticated' },
    { title: 'Quality Check', desc: 'Crafting & QA check' },
    { title: 'In Transit', desc: 'Dispatched with carrier' },
    { title: 'Delivered', desc: 'Arrived at destination' }
  ];

  const currentStep = trackedOrder ? getStatusStepIndex(trackedOrder.status) : -1;

  return (
    <div className="bg-[#faf8f5] text-zinc-900 font-sans min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="border-b border-zinc-200/80 pb-6 mb-8 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-[#3b2716] text-[#d09b68] px-3.5 py-1 rounded-full mb-2 border border-[#d09b68]/30">
            <Truck className="w-3.5 h-3.5" />
            <span className="font-bold text-[10px] uppercase tracking-widest block">Shipment Status</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[#1a120b] uppercase tracking-tight">Order Tracking</h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-8">
          
          {/* Order Inquiry Card */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-zinc-200/80 shadow-xs">
            <h3 className="text-xl font-extrabold text-[#1a120b] uppercase tracking-tight mb-2 text-center sm:text-left">
              Inquire Order Status
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed mb-6 text-center sm:text-left font-medium">
              Input your tracking reference number (e.g. <code className="bg-[#fcfaf7] border border-zinc-300/80 text-[#1a120b] font-bold px-2 py-0.5 rounded text-xs font-mono">ORD-99201-AS</code>) below to view live updates.
            </p>

            <form onSubmit={handleTrackSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <input
                  type="text"
                  required
                  placeholder="ORD-XXXXX-AS"
                  value={searchOrderId}
                  onChange={(e) => setSearchOrderId(e.target.value)}
                  className="w-full bg-[#fcfaf7] border border-zinc-300/80 rounded-xl py-3 pl-4 pr-10 text-xs text-zinc-900 uppercase font-mono font-bold tracking-widest focus:border-[#825838] focus:ring-1 focus:ring-[#825838] focus:outline-none"
                />
                <Search className="w-4 h-4 text-zinc-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
              <button
                type="submit"
                className="bg-[#825838] hover:bg-[#6e472a] text-white px-8 py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer rounded-xl shadow-md shrink-0"
              >
                Track Order
              </button>
            </form>
            {errorMsg && <p className="text-xs text-rose-600 font-bold mt-3 text-center sm:text-left">{errorMsg}</p>}
          </div>

          {/* Tracking Details Display */}
          {trackedOrder && (
            <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-lg overflow-hidden animate-fade-in">
              
              {/* Header of tracker receipt */}
              <div className="bg-gradient-to-r from-[#281c12] via-[#1a120b] to-[#110b07] text-white p-6 flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-[#3b2716]">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#d09b68] font-bold">Reference ID</p>
                  <h4 className="font-mono text-base font-extrabold tracking-widest text-white mt-1">{trackedOrder.id}</h4>
                </div>
                <div className="text-center sm:text-right">
                  <p className="text-[10px] uppercase tracking-widest text-[#d09b68] font-bold">Est. Delivery</p>
                  <p className="text-xs font-bold text-white mt-1">Within 3-5 Business Days</p>
                </div>
              </div>

              {/* Stepper block */}
              <div className="p-6 sm:p-8 border-b border-zinc-200/80">
                
                {trackedOrder.status === 'Cancelled' ? (
                  <div className="bg-rose-50 text-rose-800 border border-rose-200 p-4 rounded-xl text-center">
                    <h4 className="text-xs font-bold uppercase tracking-wider">This Order has been Cancelled</h4>
                    <p className="text-xs mt-1 font-medium">Please contact customer support at concierge@angelshoes.com for further inquiries.</p>
                  </div>
                ) : (
                  <div className="relative">
                    {/* Progress Line */}
                    <div className="absolute top-4 left-4 right-4 sm:left-6 sm:right-6 h-1 bg-zinc-200 -z-10 hidden sm:block">
                      <div
                        className="h-full bg-[#825838] transition-all duration-500"
                        style={{
                          width: `${(currentStep / (steps.length - 1)) * 100}%`
                        }}
                      />
                    </div>

                    {/* Stepper items */}
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 relative">
                      {steps.map((step, idx) => {
                        const isCompleted = idx <= currentStep;
                        const isActive = idx === currentStep;

                        return (
                          <div key={idx} className="flex sm:flex-col items-center gap-4 sm:gap-2 text-center">
                            {/* Circle Icon */}
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border-2 font-bold text-xs transition-colors ${
                                isCompleted
                                  ? 'bg-[#3b2716] text-[#d09b68] border-[#3b2716]'
                                  : 'bg-white text-zinc-300 border-zinc-200'
                              } ${isActive ? 'ring-4 ring-[#825838]/20' : ''}`}
                            >
                              {isCompleted ? '✓' : idx + 1}
                            </div>

                            {/* Content */}
                            <div className="text-left sm:text-center">
                              <h5 className={`text-xs font-extrabold uppercase ${isCompleted ? 'text-[#1a120b]' : 'text-zinc-400'}`}>
                                {step.title}
                              </h5>
                              <p className="text-[10px] text-zinc-500 font-medium mt-0.5">{step.desc}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

              </div>

              {/* Bottom details breakdown */}
              <div className="p-6 sm:p-8 bg-[#fcfaf7] grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-zinc-700">
                
                {/* Left Column: shipping address */}
                <div>
                  <h5 className="text-xs font-extrabold uppercase text-[#1a120b] mb-3 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#825838]" />
                    Delivery Destination
                  </h5>
                  <p className="font-extrabold text-[#1a120b]">{trackedOrder.shippingAddress.fullName}</p>
                  <p className="font-medium">{trackedOrder.shippingAddress.addressLine1}</p>
                  {trackedOrder.shippingAddress.addressLine2 && <p className="font-medium">{trackedOrder.shippingAddress.addressLine2}</p>}
                  <p className="font-medium">
                    {trackedOrder.shippingAddress.city}, {trackedOrder.shippingAddress.state} {trackedOrder.shippingAddress.zipCode}
                  </p>
                  <p className="font-semibold text-zinc-500 mt-2">Phone: {trackedOrder.shippingAddress.phone}</p>
                </div>

                {/* Right Column: Ordered Items Summary */}
                <div>
                  <h5 className="text-xs font-extrabold uppercase text-[#1a120b] mb-3 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#825838]" />
                    Order Summary
                  </h5>
                  <div className="space-y-2 border-b border-zinc-200/80 pb-2 mb-2">
                    {trackedOrder.items.map((item) => {
                      const product = products.find((p) => p.id === item.productId);
                      return (
                        <div key={`${item.productId}-${item.size}-${item.color}`} className="flex justify-between items-center text-xs">
                          <span>
                            <span className="font-bold text-[#1a120b]">{product ? product.name : 'Footwear'}</span> <span className="text-zinc-400 font-bold">x{item.quantity}</span>
                            <span className="text-[10px] text-zinc-500 block font-medium">Sz: {item.size} • Accent: {item.color}</span>
                          </span>
                          <span className="font-extrabold text-[#1a120b]">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex justify-between items-center font-extrabold text-[#1a120b] text-sm pt-1">
                    <span>Grand Total Paid</span>
                    <span className="text-[#825838]">${trackedOrder.totalAmount.toFixed(2)}</span>
                  </div>
                </div>

              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
