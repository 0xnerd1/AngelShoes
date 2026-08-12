import React from 'react';
import { Award, Feather, Sparkles } from 'lucide-react';

export default function AboutView() {
  const coreValues = [
    {
      title: 'Contoured Anatomy',
      icon: Feather,
      desc: 'Our shoes are engineered in partnership with physical orthopedic consultants to distribute bodily weight seamlessly, maintaining optimal pelvic alignment and avoiding joint wear.'
    },
    {
      title: 'Full Grain Integrity',
      icon: Award,
      desc: 'We procure only premium calfskins and natural suede, seasoned using vegetable-tanning processes. Zero aggressive heavy metals, full respiration, and graceful weathering.'
    },
    {
      title: 'Masterful Last-Making',
      icon: Sparkles,
      desc: 'Every shoe template starts as a hand-sculpted wooden block. We reject standardized plastic extrusion moulds, ensuring that real, natural curves form the base of your walking.'
    }
  ];

  const craftStages = [
    { num: '01', title: 'Conceptual Design', desc: 'Symmetrical balancing designed relative to postural centers.' },
    { num: '02', title: 'Hide Grading', desc: 'Manual vetting of grain densities to guarantee durability.' },
    { num: '03', title: 'Tension Stitching', desc: 'Reinforced dual seam lines with waxed threads.' },
    { num: '04', title: 'Arch Contour Alignment', desc: 'Insertion of multi-layer natural cork orthotic beds.' }
  ];

  return (
    <div className="bg-[#faf8f5] text-zinc-900 font-sans space-y-16 pb-16">
      
      {/* Hero Header */}
      <section className="bg-white/80 py-16 text-center border-b border-zinc-200/80">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#3b2716] text-[#d09b68] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-[#d09b68]/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Heritage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a120b] uppercase tracking-tight">An Unwavering Pursuit of Comfort</h2>
          <p className="text-xs sm:text-sm text-zinc-600 max-w-xl mx-auto leading-relaxed font-medium">
            Founded in 1994, ANGEL SHOES was born out of a simple, rebellious ambition: to dismantle the compromise between executive styling and physical health.
          </p>
        </div>
      </section>

      {/* Core Philosophy Detail */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-[#825838] font-bold text-xs uppercase tracking-widest block">Craftsmanship Philosophy</span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1a120b] uppercase tracking-tight leading-tight">
            Where Anatomical Research Meets Traditional Leathercraft
          </h3>
          <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-medium">
            Traditional luxury footwear often prioritizes severe angles over natural skeletal structures, forcing feet into unnatural shapes. This causes long-term strain, arch collapse, and posture issues. 
          </p>
          <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-medium">
            ANGEL SHOES challenges this layout. Our internal team partners with physiologists to model dynamic walking cycles. The resulting shoes combine generous toe-box widths with beautiful leather textures, letting you stand tall and comfortable throughout long days.
          </p>
          <div className="border-l-4 border-[#825838] pl-4 text-xs italic text-[#1a120b] font-bold">
            "Your feet form the structural baseline of your entire skeleton. When they walk in balance, the entire body rests."
          </div>
        </div>

        {/* Shoe photography */}
        <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-zinc-100 border border-zinc-200/80 shadow-lg">
          <img 
            src="/assets/products/prod-7.jpg"
            alt="Premium Shoemaking Heritage"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 right-4 bg-[#1a120b] text-[#d09b68] py-1.5 px-3 rounded-lg text-[10px] uppercase font-bold tracking-widest border border-[#d09b68]/30">
            Est. 1994
          </div>
        </div>
      </section>

      {/* Values Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coreValues.map((val) => {
            const Icon = val.icon;
            return (
              <div key={val.title} className="bg-white p-8 rounded-2xl border border-zinc-200/80 shadow-xs hover:border-[#825838] transition-all text-center space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#3b2716] text-[#d09b68] flex items-center justify-center mx-auto shadow-sm border border-[#d09b68]/20">
                  <Icon className="w-5 h-5 stroke-[2.2]" />
                </div>
                <h4 className="font-sans text-base font-extrabold text-[#1a120b] uppercase tracking-tight">{val.title}</h4>
                <p className="text-xs text-zinc-600 leading-relaxed font-medium">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Step by step outline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#281c12] via-[#1a120b] to-[#110b07] text-white rounded-3xl py-12 px-8 sm:px-16 border border-[#3b2716] space-y-12 shadow-xl">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-[#d09b68] font-bold text-xs uppercase tracking-[0.25em] block">Quality Controls</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tight mt-1">Four Stages of Contoured Comfort</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {craftStages.map((stage) => (
              <div key={stage.num} className="space-y-3">
                <span className="font-mono text-3xl font-extrabold text-[#d09b68] block">
                  {stage.num}
                </span>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                  {stage.title}
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed font-medium">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
