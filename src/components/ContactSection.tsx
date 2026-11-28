import React from 'react';
import { BusinessConfig } from '../types.ts';
import { EnquiryFormSection } from './EnquiryFormSection.tsx';
import {
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Linkedin,
  Sparkles,
  ExternalLink,
  Shield,
} from 'lucide-react';

interface ContactSectionProps {
  config: BusinessConfig;
  preselectedCategory?: string;
  prefilledMessage?: string;
  onOpenAdmin: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  config,
  preselectedCategory,
  prefilledMessage,
  onOpenAdmin,
}) => {
  return (
    <section id="contact" className="py-24 bg-[#0a0a0e] relative border-t border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/25 text-[#d4af37] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Connect With Our Atelier
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold text-white tracking-tight mb-4">
            Contact & <span className="text-gold-gradient italic">Enquiries</span>
          </h2>
          <p className="text-stone-400 text-sm sm:text-base leading-relaxed">
            We invite you to reach out for wardrobe styling consultations, custom tailoring appointments,
            or bulk textile orders. Visit our boutique or send an instant enquiry below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Business Details Column (Section 8 items) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#121319] p-7 rounded-2xl border border-stone-800 shadow-xl space-y-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#c5a059] block mb-1">
                  Official Atelier & Showroom
                </span>
                <h3 className="font-serif-luxury text-2xl font-bold text-white">
                  {config.businessName}
                </h3>
                <p className="text-xs text-stone-400 mt-1 italic">
                  "{config.tagline}"
                </p>
              </div>

              {/* Contact info list */}
              <div className="space-y-4 pt-4 border-t border-stone-800/80">
                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center text-[#d4af37] shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-stone-400 block">
                      Phone Call Desk
                    </span>
                    <a
                      href={`tel:${config.phone.replace(/[^0-9+]/g, '')}`}
                      className="text-sm font-medium text-stone-200 hover:text-[#d4af37] transition-colors"
                    >
                      {config.phone}
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-emerald-950/40 border border-emerald-800/40 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-emerald-400 block">
                      WhatsApp Fast Response
                    </span>
                    <a
                      href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
                        'Hello Melvin Textiles and Clothing Enterprises, I am interested in your products and would like to make an enquiry.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-stone-200 hover:text-emerald-400 transition-colors flex items-center gap-1.5"
                    >
                      <span>{config.whatsappDisplay}</span>
                      <ExternalLink className="w-3 h-3 text-emerald-500" />
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center text-[#d4af37] shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-stone-400 block">
                      Business Email
                    </span>
                    <a
                      href={`mailto:${config.email}`}
                      className="text-sm font-medium text-stone-200 hover:text-[#d4af37] transition-colors break-all"
                    >
                      {config.email}
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center text-[#d4af37] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-stone-400 block">
                      Atelier Address
                    </span>
                    <p className="text-sm text-stone-200 leading-snug">
                      {config.address}, {config.city}, {config.country}
                    </p>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center text-[#d4af37] shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-stone-400 block">
                      Opening Hours
                    </span>
                    <p className="text-sm text-stone-200">
                      {config.openingHours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="pt-4 border-t border-stone-800/80">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-stone-400 block mb-3">
                  Follow Our Fashion Stories
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={config.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-stone-900 hover:bg-[#c5a059] border border-stone-800 hover:border-[#c5a059] text-stone-300 hover:text-stone-950 flex items-center justify-center transition-colors"
                    title="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={config.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-stone-900 hover:bg-[#c5a059] border border-stone-800 hover:border-[#c5a059] text-stone-300 hover:text-stone-950 flex items-center justify-center transition-colors"
                    title="Facebook"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href={config.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-stone-900 hover:bg-[#c5a059] border border-stone-800 hover:border-[#c5a059] text-stone-300 hover:text-stone-950 flex items-center justify-center transition-colors"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={`https://wa.me/${config.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-emerald-950/40 hover:bg-emerald-600 border border-emerald-800/40 hover:border-emerald-500 text-emerald-400 hover:text-white flex items-center justify-center transition-colors"
                    title="WhatsApp"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Owner customizer button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="w-full py-2.5 rounded-lg border border-dashed border-[#c5a059]/40 bg-stone-900/60 hover:bg-stone-900 text-stone-300 hover:text-[#d4af37] text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Shield className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>Update Contact Details in Admin Portal</span>
                </button>
              </div>
            </div>
          </div>

          {/* Form Column (Section 6 items) */}
          <div className="lg:col-span-7">
            <EnquiryFormSection
              config={config}
              preselectedCategory={preselectedCategory}
              prefilledMessage={prefilledMessage}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
