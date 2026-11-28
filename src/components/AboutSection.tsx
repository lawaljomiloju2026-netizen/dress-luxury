import React from 'react';
import { Sparkles, HeartHandshake, Award, ShieldCheck, CheckCircle2, Scissors, ArrowRight } from 'lucide-react';

interface AboutSectionProps {
  onOpenEnquiry: (category?: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenEnquiry }) => {
  return (
    <section id="about" className="py-24 bg-[#0a0a0d] relative overflow-hidden">
      {/* Decorative background lines */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#c5a059_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Intro Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/25 text-[#d4af37] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Our Heritage & Vision
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold text-white tracking-tight mb-6">
            About <span className="text-gold-gradient italic">Melvin Textiles</span> & Clothing Enterprises
          </h2>

          {/* Exact required quotation */}
          <blockquote className="p-6 bg-[#131419] border-l-4 border-[#c5a059] rounded-r-xl text-stone-200 text-base sm:text-lg italic font-serif leading-relaxed shadow-lg">
            “At Melvin Textiles and Clothing Enterprises, we believe fashion is more than clothing — it is a
            statement of confidence, creativity, and individuality. We are committed to helping our customers
            discover stylish clothing and quality textiles suited to their needs and preferences.”
          </blockquote>
        </div>

        {/* 4 Pillars Grid (Our Story, Our Mission, Our Commitment to Quality, Why Choose Us?) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Pillar 1: Our Story */}
          <div className="bg-[#121318] p-8 rounded-xl border border-stone-800/80 hover:border-stone-700 transition-colors shadow-md">
            <div className="w-12 h-12 rounded-lg bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-center text-[#d4af37] mb-6">
              <Scissors className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-2xl font-semibold text-white mb-3">Our Story</h3>
            <p className="text-stone-300 text-sm leading-relaxed mb-4">
              Founded on a passion for impeccable sartorial tailoring and genuine fabric appreciation, Melvin Textiles
              and Clothing Enterprises was established to bridge the gap between world-class fabrics and individual
              expression. From classic bespoke menswear and stunning women’s silhouettes to grand traditional African
              regalia, we transform fine cloth into personal statements of dignity and style.
            </p>
            <p className="text-stone-400 text-xs italic bg-stone-900/60 p-3 rounded border border-stone-800/60">
              * Editable company profile: Business history and founding details can be updated via the Business Owner Admin Portal.
            </p>
          </div>

          {/* Pillar 2: Our Mission */}
          <div className="bg-[#121318] p-8 rounded-xl border border-stone-800/80 hover:border-stone-700 transition-colors shadow-md">
            <div className="w-12 h-12 rounded-lg bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-center text-[#d4af37] mb-6">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-2xl font-semibold text-white mb-3">Our Mission</h3>
            <p className="text-stone-300 text-sm leading-relaxed mb-4">
              Our mission is to empower individuals and organizations through exceptional fashion, authentic fabric
              distribution, and bespoke craftsmanship. We strive to provide personalized service, listen attentively
              to every client’s stylistic vision, and deliver garments that provide enduring comfort, effortless
              elegance, and true value.
            </p>
            <ul className="space-y-2 text-xs text-stone-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#c5a059]" /> Client-centered consultations and fitting sessions
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#c5a059]" /> Inclusive fashion catering to all body shapes and occasions
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#c5a059]" /> Sustainable, long-lasting construction and textile integrity
              </li>
            </ul>
          </div>

          {/* Pillar 3: Our Commitment to Quality */}
          <div className="bg-[#121318] p-8 rounded-xl border border-stone-800/80 hover:border-stone-700 transition-colors shadow-md">
            <div className="w-12 h-12 rounded-lg bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-center text-[#d4af37] mb-6">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-2xl font-semibold text-white mb-3">Our Commitment to Quality</h3>
            <p className="text-stone-300 text-sm leading-relaxed mb-4">
              Quality is the cornerstone of every stitch at Melvin Textiles and Clothing Enterprises. We partner with
              proven textile mills to source pure cashmere, Egyptian cotton, Swiss voile lace, brocades, and fine wools.
              Every garment undergoes meticulous inspection—from tension checks on seams to buttonhole reinforcement and
              precision ironing.
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs text-stone-300">
              <div className="bg-stone-900/60 p-2.5 rounded border border-stone-800">
                <span className="text-[#d4af37] font-semibold block">Authentic Textiles</span>
                Direct verified fabric sourcing
              </div>
              <div className="bg-stone-900/60 p-2.5 rounded border border-stone-800">
                <span className="text-[#d4af37] font-semibold block">Reinforced Seams</span>
                Durable, precision stitchwork
              </div>
            </div>
          </div>

          {/* Pillar 4: Why Choose Us? */}
          <div className="bg-[#121318] p-8 rounded-xl border border-stone-800/80 hover:border-stone-700 transition-colors shadow-md">
            <div className="w-12 h-12 rounded-lg bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-center text-[#d4af37] mb-6">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-2xl font-semibold text-white mb-3">Why Choose Us?</h3>
            <p className="text-stone-300 text-sm leading-relaxed mb-4">
              Whether you are an individual needing a standout celebration outfit, a corporate professional building a
              flawless wardrobe, or a planner sourcing bulk fabrics for a wedding train, Melvin Textiles and Clothing
              Enterprises offers:
            </p>
            <ul className="space-y-2.5 text-xs text-stone-300">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] mt-1.5 shrink-0" />
                <span><strong>Bespoke Customization:</strong> Outfits crafted strictly to your personal measurements.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] mt-1.5 shrink-0" />
                <span><strong>Transparent Enquiries:</strong> Dedicated assistance with clear pricing guidance.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] mt-1.5 shrink-0" />
                <span><strong>Prompt Turnaround:</strong> Respect for event schedules and agreed delivery deadlines.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] mt-1.5 shrink-0" />
                <span><strong>Direct Owner Accessibility:</strong> Active communication via WhatsApp and phone.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Call to action card */}
        <div className="bg-gradient-to-r from-[#171821] via-[#1a1b24] to-[#171821] p-8 rounded-2xl border border-[#c5a059]/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h3 className="font-serif-luxury text-2xl font-bold text-white mb-1">
              Have a Unique Style or Fabric Requirement?
            </h3>
            <p className="text-stone-400 text-sm max-w-xl">
              We welcome custom design briefs, bulk corporate enquiries, and bespoke wedding appointments.
            </p>
          </div>
          <button
            onClick={() => onOpenEnquiry('Custom-Made Outfits')}
            className="px-6 py-3 rounded-md bg-gold-gradient text-stone-950 font-bold uppercase tracking-wider text-xs shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 shrink-0"
          >
            <span>Discuss Your Outfit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
