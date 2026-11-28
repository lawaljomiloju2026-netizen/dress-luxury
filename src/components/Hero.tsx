import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2, Scissors, Layers, ShieldCheck, Compass } from 'lucide-react';

interface HeroProps {
  onExploreCollections: () => void;
  onOpenEnquiry: (category?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreCollections, onOpenEnquiry }) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background with luxury fashion imagery and dark vignette */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=2000&q=85"
          alt="Melvin Textiles bespoke suits and fabrics"
          className="w-full h-full object-cover object-center scale-105 transform animate-pulse duration-10000"
          style={{ animationDuration: '20s' }}
        />
        {/* Layered luxury dark overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07080a] via-[#0b0c10]/90 to-[#07080a]/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0f12] via-transparent to-[#07080a]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-900/10 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left py-12">
        <div className="max-w-3xl">
          {/* Brand Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-900/80 border border-[#c5a059]/40 backdrop-blur-md mb-6 shadow-lg">
            <Sparkles className="w-4 h-4 text-[#d4af37]" />
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#e4caa0]">
              Melvin Textiles & Clothing Enterprises
            </span>
          </div>

          {/* Prompt Required Headline */}
          <h1 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-white leading-[1.1] mb-6">
            Style That <span className="text-gold-gradient italic">Defines You.</span>
          </h1>

          {/* Prompt Required Supporting Text */}
          <p className="text-base sm:text-lg md:text-xl text-stone-300 leading-relaxed font-light mb-10 max-w-2xl">
            Discover quality fabrics, stylish clothing, and fashion that brings your personality to life. Welcome to{' '}
            <strong className="text-white font-medium">Melvin Textiles and Clothing Enterprises</strong>.
          </p>

          {/* Prompt Required CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-14">
            <button
              onClick={onExploreCollections}
              className="group px-7 py-4 rounded-md border border-[#c5a059]/50 bg-stone-950/80 text-[#f5ebd7] font-semibold text-sm tracking-wide uppercase hover:bg-stone-900 hover:border-[#d4af37] transition-all flex items-center justify-center gap-2 shadow-md"
            >
              <span>Explore Our Collections</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#d4af37]" />
            </button>

            <button
              onClick={() => onOpenEnquiry()}
              className="px-8 py-4 rounded-md bg-gold-gradient text-stone-950 font-bold text-sm tracking-wider uppercase shadow-xl hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Scissors className="w-4 h-4 text-stone-950" />
              <span>Make an Enquiry</span>
            </button>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-6 border-t border-stone-800/80 text-left">
            <div className="flex items-start gap-2.5">
              <Scissors className="w-5 h-5 text-[#c5a059] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs sm:text-sm font-semibold text-stone-200">Bespoke Fit</h4>
                <p className="text-[11px] text-stone-400">Tailored to your shape</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Layers className="w-5 h-5 text-[#c5a059] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs sm:text-sm font-semibold text-stone-200">Luxury Textiles</h4>
                <p className="text-[11px] text-stone-400">Cashmere, silk & wool</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#c5a059] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs sm:text-sm font-semibold text-stone-200">Strict Quality</h4>
                <p className="text-[11px] text-stone-400">Hand-finished seams</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Compass className="w-5 h-5 text-[#c5a059] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs sm:text-sm font-semibold text-stone-200">Global Shipping</h4>
                <p className="text-[11px] text-stone-400">Fast doorstep delivery</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
