import React, { useState } from 'react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { BusinessConfig } from '../types.ts';

interface WhatsAppWidgetProps {
  config: BusinessConfig;
}

export const WhatsAppWidget: React.FC<WhatsAppWidgetProps> = ({ config }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState(
    'Hello Melvin Textiles and Clothing Enterprises, I am interested in your products and would like to make an enquiry.'
  );

  const handleOpenWhatsApp = () => {
    const url = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(customMsg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Expandable Chat Balloon */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-[#14151b] border border-[#c5a059]/40 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-800 to-emerald-950 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-600/30 border border-emerald-400/40 flex items-center justify-center font-bold text-white font-serif">
                M
              </div>
              <div>
                <h4 className="font-semibold text-sm leading-tight">Melvin Textiles & Clothing</h4>
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>WhatsApp Fast Desk • Online</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-full bg-black/30 flex items-center justify-center text-stone-200 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-[#0e0f14] space-y-3">
            <div className="bg-stone-900 border border-stone-800 p-3 rounded-lg text-xs text-stone-300">
              <p className="font-medium text-[#e4caa0] mb-1">Welcome to Melvin Textiles!</p>
              <p>
                Have a quick fabric question, need urgent wedding group sizing, or want to share style photos?
                Chat with our master styling team directly on WhatsApp.
              </p>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-stone-400 mb-1">
                Your WhatsApp Message:
              </label>
              <textarea
                rows={3}
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                className="w-full bg-[#181920] border border-stone-800 rounded-lg p-2.5 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              onClick={handleOpenWhatsApp}
              className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Start WhatsApp Conversation</span>
            </button>

            <p className="text-[10px] text-stone-500 text-center">
              Target Number: {config.whatsappDisplay} (Configurable in Admin)
            </p>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl transition-all transform hover:scale-105 active:scale-95 border-2 border-emerald-400/40"
        aria-label="Contact Melvin Textiles on WhatsApp"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
        </span>
        <MessageSquare className="w-5 h-5 fill-white/20" />
        <span className="text-xs font-bold uppercase tracking-wider hidden sm:inline">
          {isOpen ? 'Close Chat' : 'Chat on WhatsApp'}
        </span>
      </button>
    </div>
  );
};
