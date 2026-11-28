import React from 'react';
import { initialServices } from '../data/initialData.ts';
import { Sparkles, ArrowRight, CheckCircle2, Shield, Scissors, Layers, Shirt, Users, Building, HelpCircle } from 'lucide-react';

interface ServicesSectionProps {
  onEnquireCategory: (category: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onEnquireCategory }) => {
  const serviceIcons: Record<string, React.ReactNode> = {
    'srv-1': <Shirt className="w-5 h-5 text-[#d4af37]" />,
    'srv-2': <Scissors className="w-5 h-5 text-[#d4af37]" />,
    'srv-3': <Sparkles className="w-5 h-5 text-[#d4af37]" />,
    'srv-4': <Building className="w-5 h-5 text-[#d4af37]" />,
    'srv-5': <Layers className="w-5 h-5 text-[#d4af37]" />,
    'srv-6': <Users className="w-5 h-5 text-[#d4af37]" />,
  };

  return (
    <section id="services" className="py-24 bg-[#0e0f13] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/25 text-[#d4af37] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Tailoring & Textile Solutions
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold text-white tracking-tight mb-4">
            Products & <span className="text-gold-gradient italic">Services</span>
          </h2>
          <p className="text-stone-400 text-sm sm:text-base leading-relaxed">
            From single-garment bespoke master-crafting to wholesale fabric supply and corporate uniform contracts,
            Melvin Textiles and Clothing Enterprises accommodates every sartorial need with uncompromising diligence.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {initialServices.map((srv) => (
            <div
              key={srv.id}
              className="bg-[#14151b] rounded-xl p-6 border border-stone-800/80 hover:border-[#c5a059]/40 transition-all flex flex-col justify-between group hover:shadow-lg hover:shadow-[#c5a059]/5"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center mb-5 group-hover:border-[#c5a059]/50 transition-colors">
                  {serviceIcons[srv.id] || <Shirt className="w-5 h-5 text-[#d4af37]" />}
                </div>

                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="font-serif-luxury text-xl font-semibold text-white group-hover:text-[#e4caa0] transition-colors">
                    {srv.title}
                  </h3>
                </div>

                <p className="text-stone-300 text-xs sm:text-sm leading-relaxed mb-5">
                  {srv.description}
                </p>

                <div className="space-y-2 mb-6 pt-3 border-t border-stone-800/70">
                  {srv.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-stone-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059] shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-stone-800/80 flex items-center justify-between gap-3">
                <span className="text-xs text-stone-400 font-medium italic">
                  {srv.priceNote}
                </span>

                <button
                  onClick={() => onEnquireCategory(srv.category)}
                  className="px-4 py-2 rounded-md bg-stone-900 hover:bg-[#c5a059] text-stone-200 hover:text-stone-950 text-xs font-bold uppercase tracking-wider border border-stone-700 hover:border-[#c5a059] transition-all flex items-center gap-1.5"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing transparency note */}
        <div className="bg-[#111217] rounded-xl p-6 border border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-[#d4af37] shrink-0">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Transparent Custom Pricing Policy</h4>
              <p className="text-xs text-stone-400">
                Because each garment involves varying fabric weights, hand embroidery hours, and bespoke sizing, we provide precise, custom quotes directly for your requirements.
              </p>
            </div>
          </div>
          <button
            onClick={() => onEnquireCategory('Product Pricing')}
            className="px-5 py-2.5 rounded-md bg-stone-800 hover:bg-stone-700 text-stone-100 text-xs font-semibold whitespace-nowrap border border-stone-700 transition-colors"
          >
            Request Price Quote
          </button>
        </div>
      </div>
    </section>
  );
};
