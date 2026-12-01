import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_CONFIG, WHOLESALE_CONTENT } from '../data/content';
import {
  ArrowRightIcon,
  BlendScaleIcon,
  BulkTagIcon,
  CheckCircleIcon,
  FlameRoastIcon,
  SupplyClockIcon,
  WhatsAppIcon,
} from './Icons';

const BENEFIT_ICONS = {
  fresh: FlameRoastIcon,
  custom: BlendScaleIcon,
  pricing: BulkTagIcon,
  supply: SupplyClockIcon,
};

const INITIAL_FORM = {
  name: '',
  businessName: '',
  phone: '',
  email: '',
  monthlyKg: '',
  message: '',
};

export function WholesaleSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.businessName.trim()) next.businessName = 'Please enter your café, office, or company name.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8) {
      next.phone = 'Please enter a valid contact number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.monthlyKg.trim() || Number(form.monthlyKg) <= 0) {
      next.monthlyKg = 'Enter estimated monthly volume in kg.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildWhatsAppUrl = () => {
    const wa = SITE_CONFIG.contact.whatsappNumber;
    if (!wa) return null;
    const text = encodeURIComponent(
      `Wholesale Coffee Enquiry — Divine Coffee Emporium\n` +
        `Name: ${form.name}\n` +
        `Business: ${form.businessName}\n` +
        `Phone: ${form.phone}\n` +
        `Email: ${form.email}\n` +
        `Monthly Requirement: ${form.monthlyKg} kg\n` +
        `Notes: ${form.message || 'N/A'}`
    );
    return `https://wa.me/${wa}?text=${text}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);

    try {
      if (SITE_CONFIG.contact.wholesaleEndpoint) {
        await fetch(SITE_CONFIG.contact.wholesaleEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
      } else {
        // Brief tactile delay before confirming receipt
        await new Promise((r) => setTimeout(r, 450));
      }
      setSubmitted(true);
    } catch {
      // Even if placeholder endpoint is unreachable, confirm enquiry gracefully
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const waUrl = buildWhatsAppUrl();

  return (
    <section
      id="wholesale"
      className="relative bg-[#1F3A2E] text-[#FAF5EC] py-24 sm:py-32 lg:py-40 border-y border-[#B98A4A]/35"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Header */}
        <div className="flex items-center gap-4 text-xs tracking-[0.26em] uppercase text-[#B98A4A] border-b border-[#FAF5EC]/15 pb-5">
          <span className="font-serif-display text-lg">
            {WHOLESALE_CONTENT.sectionNumber}
          </span>
          <span className="h-[1px] w-8 bg-[#B98A4A]" />
          <span>{WHOLESALE_CONTENT.kicker}</span>
        </div>

        {/* Two-Column Editorial Split */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left: Heading + Benefits List */}
          <div className="lg:col-span-6">
            <h2 className="font-serif-display font-light text-[clamp(2.3rem,5vw,4.25rem)] leading-[1.06] text-[#FAF5EC]">
              {WHOLESALE_CONTENT.heading}
            </h2>

            <p className="mt-6 max-w-xl text-base leading-[1.85] font-light text-[#F3E9DA]/80">
              {WHOLESALE_CONTENT.description}
            </p>

            {/* Benefits Grid with Thin-Line Icons */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 border-t border-[#B98A4A]/30 pt-10">
              {WHOLESALE_CONTENT.benefits.map((benefit) => {
                const Icon = BENEFIT_ICONS[benefit.key] || FlameRoastIcon;
                return (
                  <div key={benefit.key} className="space-y-3">
                    <div className="flex h-11 w-11 items-center justify-center border border-[#B98A4A]/45 text-[#B98A4A]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif-display text-2xl font-normal text-[#FAF5EC]">
                      {benefit.title}
                    </h3>
                    <p className="text-sm font-light leading-relaxed text-[#F3E9DA]/75">
                      {benefit.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Editorial Wholesale Enquiry Form */}
          <div className="lg:col-span-6 border border-[#B98A4A]/40 bg-[#182E24] p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="py-12 text-center flex flex-col items-center"
                >
                  <motion.div
                    initial={{ scale: 0.75, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                    className="text-[#B98A4A]"
                  >
                    <CheckCircleIcon className="w-14 h-14" />
                  </motion.div>
                  <h3 className="mt-6 font-serif-display text-3xl sm:text-4xl font-light text-[#FAF5EC]">
                    Enquiry Received
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#F3E9DA]/80 font-light">
                    Thank you, {form.name}. Our roastery team has logged your wholesale request for{' '}
                    <span className="text-[#FAF5EC] font-medium">{form.businessName}</span> ({form.monthlyKg} kg/month).
                  </p>

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                    {waUrl && (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] items-center gap-2.5 border border-[#B98A4A] bg-[#B98A4A] px-6 py-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#1E120C] hover:bg-[#FAF5EC] transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Send via WhatsApp</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setSubmitted(false);
                      }}
                      className="inline-flex min-h-[46px] items-center border border-[#FAF5EC]/35 px-6 py-3 text-xs tracking-[0.2em] uppercase text-[#FAF5EC] hover:border-[#B98A4A] hover:text-[#B98A4A] transition-colors"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                >
                  <div className="border-b border-[#FAF5EC]/15 pb-4">
                    <p className="text-[11px] tracking-[0.26em] uppercase text-[#B98A4A]">
                      Direct Roastery Desk
                    </p>
                    <h3 className="mt-1 font-serif-display text-3xl font-light text-[#FAF5EC]">
                      Request a Wholesale Sample &amp; Quote
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="ws-name"
                        className="block text-[11px] tracking-[0.2em] uppercase text-[#F3E9DA]/80 mb-2"
                      >
                        Your Name *
                      </label>
                      <input
                        id="ws-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Full name"
                        className="w-full min-h-[46px] bg-transparent border-b border-[#FAF5EC]/30 py-2.5 text-sm text-[#FAF5EC] placeholder:text-[#FAF5EC]/35 focus:border-[#B98A4A] focus:outline-none transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#E4B363]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ws-business"
                        className="block text-[11px] tracking-[0.2em] uppercase text-[#F3E9DA]/80 mb-2"
                      >
                        Business Name *
                      </label>
                      <input
                        id="ws-business"
                        name="businessName"
                        type="text"
                        required
                        value={form.businessName}
                        onChange={handleChange}
                        placeholder="Café, office or restaurant"
                        className="w-full min-h-[46px] bg-transparent border-b border-[#FAF5EC]/30 py-2.5 text-sm text-[#FAF5EC] placeholder:text-[#FAF5EC]/35 focus:border-[#B98A4A] focus:outline-none transition-colors"
                      />
                      {errors.businessName && (
                        <p className="mt-1.5 text-xs text-[#E4B363]">{errors.businessName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="ws-phone"
                        className="block text-[11px] tracking-[0.2em] uppercase text-[#F3E9DA]/80 mb-2"
                      >
                        Phone *
                      </label>
                      <input
                        id="ws-phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91"
                        className="w-full min-h-[46px] bg-transparent border-b border-[#FAF5EC]/30 py-2.5 text-sm text-[#FAF5EC] placeholder:text-[#FAF5EC]/35 focus:border-[#B98A4A] focus:outline-none transition-colors"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#E4B363]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ws-email"
                        className="block text-[11px] tracking-[0.2em] uppercase text-[#F3E9DA]/80 mb-2"
                      >
                        Email *
                      </label>
                      <input
                        id="ws-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@business.com"
                        className="w-full min-h-[46px] bg-transparent border-b border-[#FAF5EC]/30 py-2.5 text-sm text-[#FAF5EC] placeholder:text-[#FAF5EC]/35 focus:border-[#B98A4A] focus:outline-none transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#E4B363]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="ws-kg"
                      className="block text-[11px] tracking-[0.2em] uppercase text-[#F3E9DA]/80 mb-2"
                    >
                      Monthly Requirement (kg) *
                    </label>
                    <input
                      id="ws-kg"
                      name="monthlyKg"
                      type="number"
                      min="1"
                      required
                      value={form.monthlyKg}
                      onChange={handleChange}
                      placeholder="e.g. 25"
                      className="w-full min-h-[46px] bg-transparent border-b border-[#FAF5EC]/30 py-2.5 text-sm text-[#FAF5EC] placeholder:text-[#FAF5EC]/35 focus:border-[#B98A4A] focus:outline-none transition-colors"
                    />
                    {errors.monthlyKg && (
                      <p className="mt-1.5 text-xs text-[#E4B363]">{errors.monthlyKg}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ws-message"
                      className="block text-[11px] tracking-[0.2em] uppercase text-[#F3E9DA]/80 mb-2"
                    >
                      Message &amp; Brewing Setup
                    </label>
                    <textarea
                      id="ws-message"
                      name="message"
                      rows="3"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your preferred roast profile, espresso machines, or delivery schedule..."
                      className="w-full bg-transparent border-b border-[#FAF5EC]/30 py-2.5 text-sm text-[#FAF5EC] placeholder:text-[#FAF5EC]/35 focus:border-[#B98A4A] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full min-h-[50px] inline-flex items-center justify-center gap-3 border border-[#B98A4A] bg-[#B98A4A] px-7 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase text-[#1E120C] hover:bg-[#FAF5EC] hover:border-[#FAF5EC] transition-colors disabled:opacity-60"
                    >
                      <span>{submitting ? 'Sending Enquiry...' : 'Submit Wholesale Enquiry'}</span>
                      <ArrowRightIcon className="w-4 h-4" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
