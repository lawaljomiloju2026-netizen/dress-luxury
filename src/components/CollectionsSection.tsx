import React, { useState } from 'react';
import { ProductItem } from '../types.ts';
import { Sparkles, MessageSquare, ArrowUpRight, Check, Search, Filter } from 'lucide-react';

interface CollectionsSectionProps {
  collections: ProductItem[];
  onEnquireCategory: (category: string) => void;
}

export const CollectionsSection: React.FC<CollectionsSectionProps> = ({
  collections,
  onEnquireCategory,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalItem, setActiveModalItem] = useState<ProductItem | null>(null);

  const categories = [
    'All',
    "Men's Fashion",
    "Women's Fashion",
    'Traditional and Native Wear',
    'Corporate and Formal Wear',
    'Casual Wear',
    'Fabrics and Textiles',
    'Custom-Made Outfits',
    'Special Occasion Clothing',
  ];

  const filteredCollections = collections.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="collections" className="py-24 bg-[#0c0d10] relative">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#c5a059]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/25 text-[#d4af37] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Curated Elegance
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold text-white tracking-tight mb-4">
            Featured <span className="text-gold-gradient italic">Collections</span>
          </h2>
          <p className="text-stone-400 text-sm sm:text-base leading-relaxed">
            Explore our signature range of bespoke menswear, elegant women’s wear, royal African native attire,
            and hand-selected luxury textiles. Every creation is tailored to perfection.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-4 border-b border-stone-800">
          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-gold-gradient text-stone-950 font-bold shadow-md'
                    : 'bg-stone-900/80 text-stone-300 border border-stone-800 hover:border-stone-700 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64 shrink-0">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search collections..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-900/90 border border-stone-800 rounded-md pl-9 pr-3 py-1.5 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#c5a059] transition-colors"
            />
          </div>
        </div>

        {/* Collections Grid - 8 Required Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCollections.map((item) => (
            <div
              key={item.id}
              className="group bg-[#14151a] rounded-xl overflow-hidden border border-stone-800/80 hover:border-[#c5a059]/50 transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:shadow-[#c5a059]/5"
            >
              <div>
                {/* Image Container with Zoom effect */}
                <div className="relative h-64 overflow-hidden bg-stone-900 cursor-pointer" onClick={() => setActiveModalItem(item)}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14151a] via-transparent to-black/20" />

                  {/* Badge */}
                  {item.badge && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#0e0f12]/90 border border-[#c5a059]/40 text-[#d4af37] text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
                      {item.badge}
                    </span>
                  )}

                  {/* Category Pill */}
                  <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded text-[11px] font-semibold bg-black/75 text-stone-200 border border-stone-700/60 backdrop-blur-sm">
                    {item.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-serif-luxury text-xl font-semibold text-white group-hover:text-[#e4caa0] transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-stone-400 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">
                    {item.description}
                  </p>

                  {/* Feature Bullets */}
                  <div className="space-y-1 mb-4 pt-2 border-t border-stone-800/60">
                    {item.details.slice(0, 2).map((detail, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-[11px] text-stone-300">
                        <Check className="w-3 h-3 text-[#c5a059] shrink-0" />
                        <span className="truncate">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer with Price and Enquire CTA */}
              <div className="px-5 pb-5 pt-2 border-t border-stone-800/80 flex items-center justify-between gap-3">
                <span className="text-xs text-stone-400 font-medium italic">
                  {item.priceNote}
                </span>

                <button
                  onClick={() => onEnquireCategory(item.category)}
                  className="px-3.5 py-2 rounded-md bg-stone-900 hover:bg-[#c5a059] text-stone-200 hover:text-stone-950 text-xs font-bold uppercase tracking-wider border border-stone-700 hover:border-[#c5a059] transition-all flex items-center gap-1 shrink-0"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Demo Content Disclaimer / Owner Notice */}
        <div className="mt-12 text-center bg-stone-900/40 border border-stone-800/60 rounded-lg p-4 max-w-2xl mx-auto">
          <p className="text-xs text-stone-400">
            <strong className="text-stone-300">Business Owner Note:</strong> Sample products and collections displayed for demonstration. Real business photographs, pricing tiers, and descriptions can be customized directly in the Admin Portal.
          </p>
        </div>
      </div>

      {/* Item Detail Lightbox Modal */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#14151a] border border-stone-700 rounded-xl max-w-xl w-full overflow-hidden shadow-2xl relative">
            <div className="relative h-72 sm:h-80 bg-stone-950">
              <img
                src={activeModalItem.image}
                alt={activeModalItem.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActiveModalItem(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/80 text-white flex items-center justify-center hover:bg-black"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#d4af37]">
                  {activeModalItem.category}
                </span>
                <span className="text-xs text-stone-400 italic">
                  {activeModalItem.priceNote}
                </span>
              </div>
              <h3 className="font-serif-luxury text-2xl font-bold text-white mb-3">
                {activeModalItem.title}
              </h3>
              <p className="text-stone-300 text-sm mb-4 leading-relaxed">
                {activeModalItem.description}
              </p>

              <div className="space-y-1.5 mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">Features & Craftsmanship:</h4>
                {activeModalItem.details.map((d, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-stone-200">
                    <Check className="w-3.5 h-3.5 text-[#c5a059]" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    const cat = activeModalItem.category;
                    setActiveModalItem(null);
                    onEnquireCategory(cat);
                  }}
                  className="flex-1 py-3 rounded-md bg-gold-gradient text-stone-950 font-bold uppercase tracking-wider text-xs shadow-md hover:brightness-110"
                >
                  Make an Enquiry About This Collection
                </button>
                <button
                  onClick={() => setActiveModalItem(null)}
                  className="px-5 py-3 rounded-md border border-stone-700 text-stone-300 text-xs font-medium hover:bg-stone-800"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
