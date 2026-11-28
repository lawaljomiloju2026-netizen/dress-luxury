import React, { useState, useEffect } from 'react';
import { Phone, Mail, MessageSquare, Shield, Menu, X, Sparkles } from 'lucide-react';
import { BusinessConfig } from '../types.ts';

interface HeaderProps {
  config: BusinessConfig;
  onOpenEnquiry: (category?: string) => void;
  onOpenAdmin: () => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({
  config,
  onOpenEnquiry,
  onOpenAdmin,
  activeSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Collections', href: '#collections' },
    { name: 'Services', href: '#services' },
    { name: 'Tailoring Guide', href: '#tailoring-guide' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact Us', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Announcement & Quick Contact Bar */}
      <div className="bg-[#08080a] border-b border-[#22232a] text-xs text-stone-300 py-1.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#c5a059]/20 text-[#e6c989] border border-[#c5a059]/30">
              <Sparkles className="w-2.5 h-2.5 mr-1 text-[#d4af37]" /> NEW ORDERS WELCOME
            </span>
            <span className="hidden sm:inline text-stone-400">
              Bespoke Tailoring & Luxury Textiles • Nationwide & Global Shipping
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs ml-auto">
            <a
              href={`tel:${config.phone.replace(/[^0-9+]/g, '')}`}
              className="hidden md:flex items-center gap-1.5 hover:text-[#d4af37] transition-colors"
              title="Call Business"
            >
              <Phone className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>{config.phone}</span>
            </a>
            <a
              href={`mailto:${config.email}`}
              className="hidden lg:flex items-center gap-1.5 hover:text-[#d4af37] transition-colors"
              title="Email Business"
            >
              <Mail className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>{config.email}</span>
            </a>
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1 text-stone-400 hover:text-white transition-colors px-2 py-0.5 rounded hover:bg-stone-800/60"
              title="Business Owner Admin Dashboard"
            >
              <Shield className="w-3 h-3 text-[#c5a059]" />
              <span>Owner Portal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-all duration-300 px-4 sm:px-8 ${
          isScrolled
            ? 'bg-[#0e0f13]/95 backdrop-blur-md shadow-2xl border-b border-stone-800/80 py-3'
            : 'bg-gradient-to-b from-[#0e0f13]/90 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo / Brand Name */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[#c5a059]/60 flex items-center justify-center bg-stone-900 shadow-md group-hover:border-[#d4af37] transition-colors">
              <span className="font-brand-display text-lg sm:text-xl font-bold text-gold-gradient">M</span>
            </div>
            <div className="flex flex-col">
              <span className="font-brand-display tracking-widest text-sm sm:text-base font-bold text-stone-100 group-hover:text-[#e6c989] transition-colors">
                MELVIN TEXTILES
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.25em] uppercase text-[#c5a059] font-medium">
                & Clothing Enterprises
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className={`text-sm font-medium tracking-wide transition-colors relative py-1 ${
                    isActive ? 'text-[#d4af37]' : 'text-stone-300 hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
                'Hello Melvin Textiles and Clothing Enterprises, I am interested in your products and would like to make an enquiry.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md border border-stone-700 bg-stone-900/80 text-stone-200 hover:text-emerald-400 hover:border-emerald-500/50 transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={() => onOpenEnquiry()}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-md bg-gold-gradient text-stone-950 shadow-lg hover:shadow-[#c5a059]/25 hover:brightness-110 active:scale-95 transition-all"
            >
              <span>Make an Enquiry</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => onOpenEnquiry()}
              className="px-3 py-1.5 text-xs font-bold uppercase rounded bg-gold-gradient text-stone-950 sm:hidden"
            >
              Enquire
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-300 hover:text-white rounded-md bg-stone-900/80 border border-stone-800"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0c0d10] border-b border-stone-800 px-6 py-6 space-y-4 shadow-2xl animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="text-left py-2 text-base font-medium text-stone-200 hover:text-[#d4af37] border-b border-stone-900/80"
              >
                {link.name}
              </button>
            ))}
          </nav>

          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEnquiry();
              }}
              className="w-full py-3 rounded-md bg-gold-gradient text-stone-950 font-bold uppercase tracking-wider text-sm shadow-md"
            >
              Make an Enquiry
            </button>

            <a
              href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
                'Hello Melvin Textiles and Clothing Enterprises, I am interested in your products and would like to make an enquiry.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-md border border-emerald-500/40 bg-emerald-950/20 text-emerald-400 font-semibold text-sm flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat via WhatsApp</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full py-2 rounded-md border border-stone-800 text-stone-400 text-xs flex items-center justify-center gap-1.5 hover:text-stone-200"
            >
              <Shield className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Business Owner Admin Dashboard</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
