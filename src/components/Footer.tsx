import React, { useState } from 'react';
import { BusinessConfig } from '../types.ts';
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Instagram,
  Facebook,
  Linkedin,
  Shield,
  ArrowUp,
  Sparkles,
  Lock,
} from 'lucide-react';

interface FooterProps {
  config: BusinessConfig;
  onOpenEnquiry: (category?: string) => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ config, onOpenEnquiry, onOpenAdmin }) => {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const categories = [
    "Men's Fashion",
    "Women's Fashion",
    'Traditional and Native Wear',
    'Corporate and Formal Wear',
    'Casual Wear',
    'Fabrics and Textiles',
    'Custom-Made Outfits',
    'Special Occasion Clothing',
  ];

  return (
    <footer className="bg-[#07080a] border-t border-stone-800 text-stone-400 text-xs relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Info (Cols 1 & 2) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-[#c5a059] flex items-center justify-center bg-stone-900">
                <span className="font-brand-display text-lg font-bold text-gold-gradient">M</span>
              </div>
              <div>
                <span className="font-brand-display tracking-widest text-base font-bold text-white block">
                  MELVIN TEXTILES
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#c5a059] font-medium block">
                  & Clothing Enterprises
                </span>
              </div>
            </div>

            <p className="text-stone-400 text-xs leading-relaxed max-w-sm">
              Discover quality fabrics, stylish clothing, and fashion that brings your personality to life.
              Crafting bespoke menswear, graceful women's fashion, authentic native attire, and world-class textiles.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={config.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-stone-900 border border-stone-800 hover:border-[#c5a059] text-stone-400 hover:text-white flex items-center justify-center transition-colors"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={config.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-stone-900 border border-stone-800 hover:border-[#c5a059] text-stone-400 hover:text-white flex items-center justify-center transition-colors"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={config.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-stone-900 border border-stone-800 hover:border-[#c5a059] text-stone-400 hover:text-white flex items-center justify-center transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${config.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-emerald-950/40 border border-emerald-800/40 hover:border-emerald-500 text-emerald-400 hover:text-white flex items-center justify-center transition-colors"
                title="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif-luxury text-base font-semibold text-white tracking-wide">
              Quick Navigation
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="hover:text-[#d4af37] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#d4af37] transition-colors">
                  Our Collections
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#d4af37] transition-colors">
                  Products & Services
                </a>
              </li>
              <li>
                <a href="#tailoring-guide" className="hover:text-[#d4af37] transition-colors">
                  Tailoring & Sizing Guide
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#d4af37] transition-colors">
                  Visual Gallery
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#d4af37] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#d4af37] transition-colors">
                  Contact & Enquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="space-y-3">
            <h4 className="font-serif-luxury text-base font-semibold text-white tracking-wide">
              Fashion Categories
            </h4>
            <ul className="space-y-2">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => onOpenEnquiry(cat)}
                    className="hover:text-[#d4af37] transition-colors text-left"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="space-y-3">
            <h4 className="font-serif-luxury text-base font-semibold text-white tracking-wide">
              Get in Touch
            </h4>
            <div className="space-y-2.5">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
                <span>{config.address}, {config.city}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#c5a059] shrink-0" />
                <a href={`tel:${config.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-[#d4af37]">
                  {config.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`https://wa.me/${config.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400">
                  {config.whatsappDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#c5a059] shrink-0" />
                <a href={`mailto:${config.email}`} className="hover:text-[#d4af37] break-all">
                  {config.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Copyright, Privacy, and Owner Portal */}
        <div className="pt-8 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-stone-400">
            © {currentYear} <strong>{config.businessName}</strong>. All rights reserved. Style That Defines You.
          </p>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowPrivacyModal(true)}
              className="text-stone-400 hover:text-white transition-colors underline underline-offset-4"
            >
              Privacy Policy
            </button>

            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 text-stone-400 hover:text-[#d4af37] transition-colors"
              title="Admin & Enquiry Management Portal"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Owner Dashboard</span>
            </button>

            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-full bg-stone-900 border border-stone-800 hover:border-[#c5a059] text-stone-400 hover:text-white flex items-center justify-center transition-colors"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#14151b] border border-stone-700 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-stone-800 mb-4">
              <h3 className="font-serif-luxury text-xl font-bold text-white">
                Privacy Policy & Customer Data Notice
              </h3>
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="w-7 h-7 rounded-full bg-stone-900 text-stone-400 hover:text-white flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs text-stone-300 leading-relaxed">
              <p>
                <strong>Melvin Textiles and Clothing Enterprises</strong> respects your personal privacy.
                This policy outlines our commitments regarding the handling of information gathered through our customer enquiry form and communication channels.
              </p>
              <div>
                <h4 className="font-bold text-stone-100 uppercase tracking-wider mb-1">1. Information We Collect</h4>
                <p>
                  We collect your full name, email address, telephone/WhatsApp contact, product of interest,
                  and custom design notes strictly when you submit an enquiry form or message us.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-stone-100 uppercase tracking-wider mb-1">2. How We Use Your Details</h4>
                <p>
                  Your information is solely used to respond to your specific fashion enquiry, prepare price estimates,
                  schedule measurements, and coordinate garment production and delivery. We never sell or lease your details to third parties.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-stone-100 uppercase tracking-wider mb-1">3. Direct Messaging</h4>
                <p>
                  When you initiate a WhatsApp conversation, standard WhatsApp end-to-end encryption protocols apply.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-stone-100 uppercase tracking-wider mb-1">4. Data Inquiries</h4>
                <p>
                  To review, update, or delete your contact records with us, contact our desk at {config.email}.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-800 text-right">
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="px-5 py-2.5 rounded-md bg-stone-800 text-stone-100 text-xs font-semibold hover:bg-stone-700 transition-colors"
              >
                Close Notice
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
