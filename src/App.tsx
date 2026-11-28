/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { initialConfig, initialCollections } from './data/initialData.ts';
import { BusinessConfig, ProductItem } from './types.ts';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { CollectionsSection } from './components/CollectionsSection.tsx';
import { ServicesSection } from './components/ServicesSection.tsx';
import { TailoringGuideSection } from './components/TailoringGuideSection.tsx';
import { GallerySection } from './components/GallerySection.tsx';
import { AboutSection } from './components/AboutSection.tsx';
import { TestimonialsSection } from './components/TestimonialsSection.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { Footer } from './components/Footer.tsx';
import { WhatsAppWidget } from './components/WhatsAppWidget.tsx';
import { AdminPortal } from './components/AdminPortal.tsx';
import { EnquiryFormSection } from './components/EnquiryFormSection.tsx';
import { X } from 'lucide-react';

export default function App() {
  const [config, setConfig] = useState<BusinessConfig>(initialConfig);
  const [collections] = useState<ProductItem[]>(initialCollections);
  const [activeSection, setActiveSection] = useState<string>('home');

  // Enquiry modal / scroll targets
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("Men's Fashion");
  const [prefilledMessage, setPrefilledMessage] = useState<string>('');

  // Admin dashboard modal
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Load config from server
  useEffect(() => {
    fetch('/api/config')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.config) {
          setConfig(data.config);
        }
      })
      .catch((err) => {
        console.warn('Could not fetch server config, using defaults:', err);
      });
  }, []);

  // Intersection observer for active section navigation highlighting
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'collections', 'services', 'tailoring-guide', 'gallery', 'about', 'contact'];
      const scrollPos = window.scrollY + 250;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenEnquiry = (category?: string) => {
    if (category) {
      setSelectedCategory(category);
    }
    // Smoothly scroll down to enquiry form or open quick modal
    const enquiryEl = document.getElementById('enquiry');
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsEnquiryModalOpen(true);
    }
  };

  const handleOpenEnquiryModalExplicit = (category?: string) => {
    if (category) {
      setSelectedCategory(category);
    }
    setIsEnquiryModalOpen(true);
  };

  const handleOpenWithMeasurements = (measurementsText: string) => {
    setPrefilledMessage(measurementsText);
    setSelectedCategory('Custom-Made Outfits');
    const enquiryEl = document.getElementById('enquiry');
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsEnquiryModalOpen(true);
    }
  };

  const handleScrollToCollections = () => {
    const el = document.getElementById('collections');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0e0f12] text-stone-100 flex flex-col font-sans selection:bg-[#c5a059] selection:text-black">
      {/* Top Header & Navigation */}
      <Header
        config={config}
        onOpenEnquiry={handleOpenEnquiry}
        onOpenAdmin={() => setIsAdminOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onExploreCollections={handleScrollToCollections}
          onOpenEnquiry={handleOpenEnquiry}
        />

        {/* Featured Collections Section */}
        <CollectionsSection
          collections={collections}
          onEnquireCategory={handleOpenEnquiry}
        />

        {/* Products and Services Section */}
        <ServicesSection onEnquireCategory={handleOpenEnquiry} />

        {/* Tailoring & Sizing Measurement Guide Section */}
        <TailoringGuideSection onOpenEnquiryWithMeasurements={handleOpenWithMeasurements} />

        {/* Gallery Section */}
        <GallerySection onEnquireCategory={handleOpenEnquiry} />

        {/* About Us Section */}
        <AboutSection onOpenEnquiry={handleOpenEnquiry} />

        {/* Customer Testimonials Section */}
        <TestimonialsSection />

        {/* Contact Us & Customer Enquiry Form Section */}
        <ContactSection
          config={config}
          preselectedCategory={selectedCategory}
          prefilledMessage={prefilledMessage}
          onOpenAdmin={() => setIsAdminOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer
        config={config}
        onOpenEnquiry={handleOpenEnquiry}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Floating WhatsApp Widget */}
      <WhatsAppWidget config={config} />

      {/* Admin Portal Modal */}
      <AdminPortal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        config={config}
        onConfigUpdated={(newCfg) => setConfig(newCfg)}
      />

      {/* Dedicated Quick Enquiry Modal (when clicked from floating/header on mobile or remote cards) */}
      {isEnquiryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#121319] border border-stone-700 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl relative p-6 sm:p-8">
            <button
              onClick={() => setIsEnquiryModalOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-900 border border-stone-800 text-stone-400 hover:text-white flex items-center justify-center transition-colors"
              aria-label="Close Enquiry Modal"
            >
              <X className="w-5 h-5" />
            </button>

            <EnquiryFormSection
              config={config}
              preselectedCategory={selectedCategory}
              prefilledMessage={prefilledMessage}
            />
          </div>
        </div>
      )}
    </div>
  );
}
