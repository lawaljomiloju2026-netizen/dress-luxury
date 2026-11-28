import React, { useState } from 'react';
import { initialGallery } from '../data/initialData.ts';
import { GalleryItem } from '../types.ts';
import { Sparkles, Maximize2, ArrowUpRight, X } from 'lucide-react';

interface GallerySectionProps {
  onEnquireCategory: (category: string) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onEnquireCategory }) => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeLightbox, setActiveLightbox] = useState<GalleryItem | null>(null);

  const filters = [
    'All',
    "Men's Fashion",
    "Women's Fashion",
    'Traditional and Native Wear',
    'Fabrics and Textiles',
    'Custom-Made Outfits',
    'Casual Wear',
  ];

  const filteredItems = initialGallery.filter((item) => {
    if (selectedFilter === 'All') return true;
    return item.category === selectedFilter;
  });

  return (
    <section id="gallery" className="py-24 bg-[#0c0d10] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/25 text-[#d4af37] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Visual Portfolio
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold text-white tracking-tight mb-4">
            Lookbook & <span className="text-gold-gradient italic">Craftsmanship Gallery</span>
          </h2>
          <p className="text-stone-400 text-sm sm:text-base leading-relaxed">
            Witness the artistry of our master tailors and the sumptuous textures of our imported textiles.
            Click any piece to inspect craftsmanship details or launch an immediate enquiry.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                selectedFilter === filter
                  ? 'bg-gold-gradient text-stone-950 font-bold shadow-md'
                  : 'bg-stone-900/80 text-stone-300 border border-stone-800 hover:border-stone-700 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gallery Masonry-style Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-xl overflow-hidden bg-stone-900 border border-stone-800 aspect-[3/4] cursor-pointer shadow-lg"
              onClick={() => setActiveLightbox(item)}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Hover Overlay Content */}
              <div className="absolute inset-0 p-5 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="px-2.5 py-1 rounded bg-black/60 border border-stone-700/80 text-[10px] font-semibold text-[#d4af37] uppercase tracking-wider backdrop-blur-sm">
                    {item.category}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-black/60 border border-stone-700 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div>
                  <h3 className="font-serif-luxury text-lg font-bold text-white mb-1 group-hover:text-[#e4caa0] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-300 line-clamp-2 mb-3">
                    {item.caption}
                  </p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onEnquireCategory(item.category);
                    }}
                    className="w-full py-1.5 rounded bg-[#c5a059]/90 hover:bg-[#c5a059] text-stone-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1 transition-colors"
                  >
                    <span>Enquire This Style</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#14151b] border border-stone-700 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl relative">
            <div className="relative max-h-[65vh] bg-black flex items-center justify-center">
              <img
                src={activeLightbox.image}
                alt={activeLightbox.title}
                className="max-h-[65vh] w-auto object-contain mx-auto"
              />
              <button
                onClick={() => setActiveLightbox(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/70 text-white border border-stone-700 flex items-center justify-center hover:bg-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#d4af37]">
                  {activeLightbox.category}
                </span>
              </div>
              <h3 className="font-serif-luxury text-2xl font-bold text-white mb-2">
                {activeLightbox.title}
              </h3>
              <p className="text-stone-300 text-sm mb-6 leading-relaxed">
                {activeLightbox.caption}
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    const cat = activeLightbox.category;
                    setActiveLightbox(null);
                    onEnquireCategory(cat);
                  }}
                  className="flex-1 py-3 rounded-md bg-gold-gradient text-stone-950 font-bold uppercase tracking-wider text-xs shadow-md hover:brightness-110"
                >
                  Make an Enquiry About This Style
                </button>
                <button
                  onClick={() => setActiveLightbox(null)}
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
