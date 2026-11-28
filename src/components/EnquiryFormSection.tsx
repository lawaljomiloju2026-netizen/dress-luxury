import React, { useState, useEffect } from 'react';
import { ClothingCategory, EnquiryType, PreferredContactMethod, BusinessConfig } from '../types.ts';
import {
  Send,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Phone,
  Mail,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  ExternalLink,
} from 'lucide-react';

interface EnquiryFormSectionProps {
  config: BusinessConfig;
  preselectedCategory?: string;
  prefilledMessage?: string;
}

export const EnquiryFormSection: React.FC<EnquiryFormSectionProps> = ({
  config,
  preselectedCategory,
  prefilledMessage,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<string>(preselectedCategory || "Men's Fashion");
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('Product Pricing');
  const [preferredContact, setPreferredContact] = useState<PreferredContactMethod>('WhatsApp');
  const [quantity, setQuantity] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  // UI state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<{
    enquiryId: string;
    message: string;
  } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  // Sync props when user clicks an enquiry button in a different section
  useEffect(() => {
    if (preselectedCategory) {
      setCategory(preselectedCategory);
      if (!subject) {
        setSubject(`Enquiry regarding ${preselectedCategory}`);
      }
    }
  }, [preselectedCategory]);

  useEffect(() => {
    if (prefilledMessage) {
      setMessage((prev) => (prev ? `${prev}\n\n${prefilledMessage}` : prefilledMessage));
    }
  }, [prefilledMessage]);

  const categories: ClothingCategory[] = [
    "Men's Fashion",
    "Women's Fashion",
    'Traditional and Native Wear',
    'Corporate and Formal Wear',
    'Casual Wear',
    'Fabrics and Textiles',
    'Custom-Made Outfits',
    'Special Occasion Clothing',
    'Ready-to-wear Clothing',
    'Other',
  ];

  const enquiryTypes: EnquiryType[] = [
    'Product Pricing',
    'Product Availability',
    'Custom Clothing',
    'Bulk Orders',
    'Fabric and Textile Enquiries',
    'General Enquiry',
  ];

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) {
      newErrors.fullName = 'Full Name is required.';
    } else if (fullName.trim().length < 2) {
      newErrors.fullName = 'Full Name must be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = 'Email Address is required.';
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address (e.g. name@domain.com).';
    }

    const digitsOnly = phone.replace(/[^0-9]/g, '');
    if (!phone.trim()) {
      newErrors.phone = 'Phone Number is required.';
    } else if (digitsOnly.length < 7) {
      newErrors.phone = 'Please enter a valid phone number with country/area code.';
    }

    if (!category) {
      newErrors.category = 'Please select a product or service category.';
    }

    if (!enquiryType) {
      newErrors.enquiryType = 'Please select a type of enquiry.';
    }

    if (!subject.trim()) {
      newErrors.subject = 'Subject is required.';
    } else if (subject.trim().length < 3) {
      newErrors.subject = 'Subject should be at least 3 characters.';
    }

    if (!message.trim()) {
      newErrors.message = 'Message is required.';
    } else if (message.trim().length < 10) {
      newErrors.message = 'Please provide more details in your message (minimum 10 characters).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          category,
          enquiryType,
          preferredContact,
          quantity,
          budgetRange,
          subject,
          message,
          website_honey: honeypot, // Spam trap
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit enquiry. Please check your connection.');
      }

      setSubmissionSuccess({
        enquiryId: data.enquiryId,
        message: data.message,
      });

      // Clear form inputs
      setFullName('');
      setEmail('');
      setPhone('');
      setQuantity('');
      setBudgetRange('');
      setSubject('');
      setMessage('');
      setErrors({});
    } catch (err: any) {
      console.error('Enquiry submission error:', err);
      setServerError(err.message || 'An error occurred while submitting your enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const generateWhatsAppMessageUrl = () => {
    const text = `Hello Melvin Textiles and Clothing Enterprises, I am contacting you regarding an enquiry.\n\n` +
      `*Name:* ${fullName || 'Customer'}\n` +
      `*Category:* ${category}\n` +
      `*Enquiry Type:* ${enquiryType}\n` +
      `*Subject:* ${subject || 'Product and Styling Enquiry'}\n\n` +
      (message ? `*Details:* ${message}` : 'I would like more information on your collections and pricing.');

    return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div id="enquiry" className="bg-[#121319] rounded-2xl border border-[#c5a059]/30 p-6 sm:p-10 shadow-2xl relative">
      <div className="max-w-3xl mx-auto">
        {/* Form Title & Subtitle */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/25 text-[#d4af37] text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Customer Enquiry Portal
          </div>
          <h3 className="font-serif-luxury text-2xl sm:text-4xl font-semibold text-white tracking-tight">
            Make an <span className="text-gold-gradient italic">Enquiry</span>
          </h3>
          <p className="text-stone-400 text-xs sm:text-sm mt-2 max-w-xl mx-auto">
            Fill out the form below to enquire about clothing designs, available fabric yards, custom tailoring,
            or bulk orders. Our team will review your request promptly.
          </p>
        </div>

        {/* Success Banner */}
        {submissionSuccess ? (
          <div className="p-8 rounded-xl bg-emerald-950/40 border border-emerald-500/50 text-center animate-in fade-in duration-300">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="inline-block px-3 py-1 rounded bg-stone-900 border border-stone-800 text-xs text-[#d4af37] font-mono font-semibold mb-3">
              Reference: {submissionSuccess.enquiryId}
            </div>

            {/* Prompt exact text */}
            <h4 className="text-lg sm:text-xl font-serif text-white font-semibold mb-2">
              Submission Confirmed
            </h4>
            <p className="text-stone-200 text-sm sm:text-base leading-relaxed max-w-xl mx-auto mb-6">
              {submissionSuccess.message}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={generateWhatsAppMessageUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Follow Up on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setSubmissionSuccess(null)}
                className="w-full sm:w-auto px-6 py-3 rounded-md bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Send Another Enquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Honeypot anti-spam field hidden from humans */}
            <input
              type="text"
              name="website_honey"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            {serverError && (
              <div className="p-4 rounded-lg bg-red-950/50 border border-red-500/50 text-red-300 text-xs flex items-center gap-2.5">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{serverError}</span>
              </div>
            )}

            {/* Row 1: Full Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                  Full Name <span className="text-[#c5a059]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Adeola Johnson"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors({ ...errors, fullName: '' });
                  }}
                  className={`w-full bg-[#181920] border ${
                    errors.fullName ? 'border-red-500' : 'border-stone-800 focus:border-[#c5a059]'
                  } rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none transition-colors`}
                  required
                />
                {errors.fullName && <p className="text-red-400 text-[11px] mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                  Email Address <span className="text-[#c5a059]">*</span>
                </label>
                <input
                  type="email"
                  placeholder="e.g. adeola@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                  className={`w-full bg-[#181920] border ${
                    errors.email ? 'border-red-500' : 'border-stone-800 focus:border-[#c5a059]'
                  } rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none transition-colors`}
                  required
                />
                {errors.email && <p className="text-red-400 text-[11px] mt-1">{errors.email}</p>}
              </div>
            </div>

            {/* Row 2: Phone Number & Preferred Contact Method */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                  Phone Number <span className="text-[#c5a059]">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="e.g. +234 802 000 0000"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors({ ...errors, phone: '' });
                  }}
                  className={`w-full bg-[#181920] border ${
                    errors.phone ? 'border-red-500' : 'border-stone-800 focus:border-[#c5a059]'
                  } rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none transition-colors`}
                  required
                />
                {errors.phone && <p className="text-red-400 text-[11px] mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                  Preferred Contact Method <span className="text-[#c5a059]">*</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['WhatsApp', 'Phone Call', 'Email'] as PreferredContactMethod[]).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPreferredContact(method)}
                      className={`py-3 px-2 rounded-lg text-xs font-medium border text-center transition-all flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
                        preferredContact === method
                          ? 'bg-[#c5a059]/20 border-[#c5a059] text-white font-bold'
                          : 'bg-[#181920] border-stone-800 text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      {method === 'WhatsApp' && <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />}
                      {method === 'Phone Call' && <Phone className="w-3.5 h-3.5 text-blue-400" />}
                      {method === 'Email' && <Mail className="w-3.5 h-3.5 text-amber-400" />}
                      <span>{method}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 3: Product / Service of Interest & Type of Enquiry */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                  Product / Service of Interest <span className="text-[#c5a059]">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    if (errors.category) setErrors({ ...errors, category: '' });
                  }}
                  className={`w-full bg-[#181920] border ${
                    errors.category ? 'border-red-500' : 'border-stone-800 focus:border-[#c5a059]'
                  } rounded-lg px-4 py-3 text-sm text-white focus:outline-none transition-colors cursor-pointer`}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat} className="bg-stone-900 text-white">
                      {cat}
                    </option>
                  ))}
                </select>
                {errors.category && <p className="text-red-400 text-[11px] mt-1">{errors.category}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                  Type of Enquiry <span className="text-[#c5a059]">*</span>
                </label>
                <select
                  value={enquiryType}
                  onChange={(e) => {
                    setEnquiryType(e.target.value as EnquiryType);
                    if (errors.enquiryType) setErrors({ ...errors, enquiryType: '' });
                  }}
                  className={`w-full bg-[#181920] border ${
                    errors.enquiryType ? 'border-red-500' : 'border-stone-800 focus:border-[#c5a059]'
                  } rounded-lg px-4 py-3 text-sm text-white focus:outline-none transition-colors cursor-pointer`}
                >
                  {enquiryTypes.map((type) => (
                    <option key={type} value={type} className="bg-stone-900 text-white">
                      {type}
                    </option>
                  ))}
                </select>
                {errors.enquiryType && <p className="text-red-400 text-[11px] mt-1">{errors.enquiryType}</p>}
              </div>
            </div>

            {/* Row 4: Quantity Required (Optional) & Budget Range (Optional) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                  Quantity Required <span className="text-stone-500 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. 1 suit, 5 yards, 20 pieces for bridal train"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full bg-[#181920] border border-stone-800 focus:border-[#c5a059] rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                  Budget Range <span className="text-stone-500 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Standard, Premium, or Specific Amount"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full bg-[#181920] border border-stone-800 focus:border-[#c5a059] rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Row 5: Subject */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                Subject <span className="text-[#c5a059]">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Pricing enquiry for custom 3-piece native outfit"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject) setErrors({ ...errors, subject: '' });
                }}
                className={`w-full bg-[#181920] border ${
                  errors.subject ? 'border-red-500' : 'border-stone-800 focus:border-[#c5a059]'
                } rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none transition-colors`}
                required
              />
              {errors.subject && <p className="text-red-400 text-[11px] mt-1">{errors.subject}</p>}
            </div>

            {/* Row 6: Message Textarea */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300">
                  Message Details <span className="text-[#c5a059]">*</span>
                </label>
                <span className="text-[11px] text-stone-500">
                  {message.length} characters (min 10)
                </span>
              </div>
              <textarea
                rows={5}
                placeholder="Please describe your style ideas, required fabric types, occasion date, fitting preferences, or any specific questions..."
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors({ ...errors, message: '' });
                }}
                className={`w-full bg-[#181920] border ${
                  errors.message ? 'border-red-500' : 'border-stone-800 focus:border-[#c5a059]'
                } rounded-lg p-4 text-sm text-white placeholder-stone-500 focus:outline-none transition-colors`}
                required
              />
              {errors.message && <p className="text-red-400 text-[11px] mt-1">{errors.message}</p>}
            </div>

            {/* Privacy notice required by prompt */}
            <div className="p-3.5 rounded-lg bg-stone-900/60 border border-stone-800/80 flex items-start gap-2.5 text-xs text-stone-400">
              <ShieldCheck className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
              <span>
                <strong>Privacy Notice:</strong> Customer details submitted through this form will strictly be used
                by Melvin Textiles and Clothing Enterprises to reply to your specific enquiry and provide fashion recommendations.
                We do not share your private contact information with third parties.
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 rounded-lg font-bold uppercase tracking-wider text-sm shadow-xl flex items-center justify-center gap-2 transition-all ${
                isSubmitting
                  ? 'bg-stone-700 text-stone-400 cursor-not-allowed'
                  : 'bg-gold-gradient text-stone-950 hover:brightness-110 active:scale-[0.99] hover:shadow-[#c5a059]/20'
              }`}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Processing Enquiry...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 text-stone-950" />
                  <span>Submit Enquiry</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
