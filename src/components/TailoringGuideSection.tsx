import React, { useState } from 'react';
import { Scissors, Ruler, Sparkles, Check, Copy, CheckCheck, HelpCircle } from 'lucide-react';

interface TailoringGuideSectionProps {
  onOpenEnquiryWithMeasurements: (text: string) => void;
}

export const TailoringGuideSection: React.FC<TailoringGuideSectionProps> = ({
  onOpenEnquiryWithMeasurements,
}) => {
  const [chest, setChest] = useState('');
  const [shoulder, setShoulder] = useState('');
  const [sleeve, setSleeve] = useState('');
  const [waist, setWaist] = useState('');
  const [length, setLength] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const measurementPoints = [
    {
      title: 'Shoulder Width',
      desc: 'Measure horizontally across the back from the edge of the left shoulder bone to the right shoulder bone.',
    },
    {
      title: 'Chest / Bust',
      desc: 'Wrap the tape under arms across the fullest part of the chest, keeping the tape level and breathing naturally.',
    },
    {
      title: 'Sleeve Length',
      desc: 'Measure from the shoulder point down past the elbow to the wrist bone where the shirt cuff rests.',
    },
    {
      title: 'Waist & Inseam',
      desc: 'For trousers, measure around natural waist circumference, and from the crotch down to the top of the shoe heel.',
    },
    {
      title: 'Agbada / Kaftan Length',
      desc: 'Measure from the base of the neck down to the desired hem (typically calf-length or ankle for grand occasions).',
    },
  ];

  const handleApplyToEnquiry = () => {
    const formatted = `Bespoke Measurements Provided by Client:
- Shoulder: ${shoulder || 'Pending'}
- Chest/Bust: ${chest || 'Pending'}
- Sleeve: ${sleeve || 'Pending'}
- Waist: ${waist || 'Pending'}
- Trouser/Gown Length: ${length || 'Pending'}
${notes ? `- Additional Styling Notes: ${notes}` : ''}`;

    onOpenEnquiryWithMeasurements(formatted);
  };

  const handleCopy = () => {
    const formatted = `Shoulder: ${shoulder}, Chest: ${chest}, Sleeve: ${sleeve}, Waist: ${waist}, Length: ${length}. Notes: ${notes}`;
    navigator.clipboard.writeText(formatted);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="tailoring-guide" className="py-24 bg-[#0a0a0d] relative border-t border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/25 text-[#d4af37] text-xs font-semibold uppercase tracking-wider mb-3">
            <Ruler className="w-3.5 h-3.5" /> Bespoke Fitting Masterclass
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold text-white tracking-tight mb-4">
            Custom Fit & <span className="text-gold-gradient italic">Measurement Guide</span>
          </h2>
          <p className="text-stone-400 text-sm sm:text-base leading-relaxed">
            At Melvin Textiles and Clothing Enterprises, we believe a garment should fit you like a second skin.
            Follow our measurement guidelines below or use our interactive notepad to send your dimensions with your enquiry.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Measurement Guidelines Column */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-serif-luxury text-2xl font-semibold text-white mb-4 flex items-center gap-2">
              <Scissors className="w-5 h-5 text-[#d4af37]" /> Key Measurement Checkpoints
            </h3>

            <div className="space-y-3">
              {measurementPoints.map((point, idx) => (
                <div
                  key={idx}
                  className="bg-[#121318] p-5 rounded-xl border border-stone-800/90 hover:border-stone-700 transition-colors flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-full bg-stone-900 border border-[#c5a059]/40 flex items-center justify-center text-[#d4af37] font-bold text-xs shrink-0">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-1">{point.title}</h4>
                    <p className="text-xs text-stone-300 leading-relaxed">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* In-person fitting note */}
            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800 flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-[#c5a059] shrink-0" />
              <p className="text-xs text-stone-300">
                Prefer an in-person measurement? You can schedule a private fitting appointment at our atelier or request a visiting master tailor for bridal and executive parties.
              </p>
            </div>
          </div>

          {/* Interactive Measurement Notepad Column */}
          <div className="lg:col-span-5 bg-[#14151b] p-6 sm:p-8 rounded-2xl border border-[#c5a059]/30 shadow-2xl relative">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#d4af37]">Interactive Helper</span>
              <button
                type="button"
                onClick={handleCopy}
                className="text-[11px] text-stone-400 hover:text-white flex items-center gap-1 transition-colors"
                title="Copy measurements to clipboard"
              >
                {copied ? <CheckCheck className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>

            <h3 className="font-serif-luxury text-2xl font-semibold text-white mb-2">
              Save Your Measurements
            </h3>
            <p className="text-stone-400 text-xs mb-6">
              Enter your dimensions (in inches or cm) below. Click "Attach to Enquiry" to automatically paste them into your enquiry message.
            </p>

            <div className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-stone-300 mb-1">Shoulder</label>
                  <input
                    type="text"
                    placeholder="e.g. 19 in / 48 cm"
                    value={shoulder}
                    onChange={(e) => setShoulder(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 rounded-md px-3 py-2 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-[#c5a059]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-stone-300 mb-1">Chest / Bust</label>
                  <input
                    type="text"
                    placeholder="e.g. 42 in / 106 cm"
                    value={chest}
                    onChange={(e) => setChest(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 rounded-md px-3 py-2 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-[#c5a059]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-stone-300 mb-1">Sleeve Length</label>
                  <input
                    type="text"
                    placeholder="e.g. 26 in / 66 cm"
                    value={sleeve}
                    onChange={(e) => setSleeve(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 rounded-md px-3 py-2 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-[#c5a059]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-stone-300 mb-1">Waist</label>
                  <input
                    type="text"
                    placeholder="e.g. 34 in / 86 cm"
                    value={waist}
                    onChange={(e) => setWaist(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 rounded-md px-3 py-2 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-[#c5a059]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-stone-300 mb-1">Trouser or Gown Length</label>
                <input
                  type="text"
                  placeholder="e.g. 41 in / 104 cm"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-800 rounded-md px-3 py-2 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-[#c5a059]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-stone-300 mb-1">Posture / Fit Preferences</label>
                <input
                  type="text"
                  placeholder="e.g. Slim fit, broader chest, prefer relaxed trousers"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-800 rounded-md px-3 py-2 text-xs text-white placeholder-stone-600 focus:outline-none focus:border-[#c5a059]"
                />
              </div>

              <button
                type="button"
                onClick={handleApplyToEnquiry}
                className="w-full mt-4 py-3 rounded-md bg-gold-gradient text-stone-950 font-bold uppercase tracking-wider text-xs shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Scissors className="w-4 h-4 text-stone-950" />
                <span>Attach To Enquiry Form</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
