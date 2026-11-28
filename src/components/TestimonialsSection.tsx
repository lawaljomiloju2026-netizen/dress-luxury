import React from 'react';
import { initialTestimonials } from '../data/initialData.ts';
import { Star, Quote, Sparkles, AlertCircle } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-[#0a0a0d] relative border-t border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/25 text-[#d4af37] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Client Experiences
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold text-white tracking-tight mb-4">
            Words of <span className="text-gold-gradient italic">Distinction</span>
          </h2>
          <p className="text-stone-400 text-sm sm:text-base leading-relaxed">
            See how clients describe the fit, fabric richness, and personalized service of Melvin Textiles and Clothing Enterprises.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {initialTestimonials.map((item) => (
            <div
              key={item.id}
              className="bg-[#121318] p-8 rounded-2xl border border-stone-800/80 flex flex-col justify-between relative group hover:border-[#c5a059]/40 transition-colors shadow-lg"
            >
              <Quote className="w-8 h-8 text-[#c5a059]/30 absolute top-6 right-6" />

              <div>
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 text-[#d4af37] mb-5">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#d4af37]" />
                  ))}
                </div>

                <p className="text-stone-300 text-sm italic leading-relaxed mb-6 font-serif">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-stone-800/80 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-white">{item.clientName}</h4>
                  <p className="text-[11px] text-stone-400">{item.roleOrOccasion}</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-stone-900 border border-stone-700/80 text-[#c5a059]">
                  {item.outfitType}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Demo Review Badge as required by prompt */}
        <div className="max-w-2xl mx-auto bg-stone-900/50 border border-stone-800/80 rounded-xl p-4 text-center flex items-center justify-center gap-2.5 text-xs text-stone-400">
          <AlertCircle className="w-4 h-4 text-[#c5a059] shrink-0" />
          <span>
            <strong>Editorial Notice:</strong> Representative demonstration reviews shown for site layout. Verified client testimonials can be updated or uploaded via the Admin Portal before publication.
          </span>
        </div>
      </div>
    </section>
  );
};
