import { CheckCircle2, Info, Mail, MessageCircle, Send } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '../data/studioData';
import { InquiryFormState, PersonalProfile } from '../types/portfolio';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  profile: PersonalProfile;
  prefillType?: string;
  prefillBudget?: string;
  prefillDescription?: string;
}

const WEBSITE_TYPE_OPTIONS = [
  'Business Website',
  'E-commerce Store',
  'Portfolio Website',
  'Landing Page',
  'Website Redesign',
  'Custom Interactive Website',
];

const BUDGET_OPTIONS = [
  '₹4,999 — Starter Website',
  '₹9,999 — Business Website',
  '₹19,999 — Premium Website',
  'Custom Estimate / Flexible',
];

export function ContactSection({
  profile,
  prefillType,
  prefillBudget,
  prefillDescription,
}: ContactSectionProps) {
  const [form, setForm] = useState<InquiryFormState>({
    fullName: '',
    email: '',
    businessName: '',
    websiteType: prefillType || WEBSITE_TYPE_OPTIONS[0],
    budgetRange: prefillBudget || BUDGET_OPTIONS[1],
    description: prefillDescription || '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormState, string>>>({});
  const [submittedDemo, setSubmittedDemo] = useState<InquiryFormState | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      websiteType: prefillType || prev.websiteType,
      budgetRange: prefillBudget || prev.budgetRange,
      description: prefillDescription !== undefined ? prefillDescription : prev.description,
    }));
  }, [prefillType, prefillBudget, prefillDescription]);

  const validate = () => {
    const nextErrors: Partial<Record<keyof InquiryFormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.businessName.trim()) {
      nextErrors.businessName = 'Please enter your business or project name.';
    }
    if (!form.description.trim() || form.description.trim().length < 10) {
      nextErrors.description = 'Please share a short description (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedDemo({ ...form });
  };

  const whatsappDirectUrl = WHATSAPP_URL;
  const whatsappWithFormUrl = submittedDemo
    ? buildWhatsAppUrl(
        `Hello Ajay (WEBNEX.CNG)! My name is ${submittedDemo.fullName} (${submittedDemo.businessName}). I'm interested in a ${submittedDemo.websiteType} (${submittedDemo.budgetRange}). Project details: ${submittedDemo.description}`
      )
    : whatsappDirectUrl;

  return (
    <section id="contact" className="border-t border-[#E2E8F0] bg-[#F5F7FA] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Conversion, Email & WhatsApp */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                Start Your Project · {profile.brand}
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#172554] sm:text-5xl">
                YOUR NEXT WEBSITE STARTS HERE.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#334155]">
                Tell me about your business or pick a demo style you liked. Reach out directly on
                WhatsApp, send an email, or prepare your inquiry below.
              </p>

              {/* Prominent WhatsApp Card */}
              <div className="mt-7 rounded-3xl border border-[#2563EB]/25 bg-[#DBEAFE]/65 p-6 shadow-xs">
                <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Fastest Way to Connect
                </p>
                <p className="mt-2 font-display text-2xl font-bold text-[#172554]">
                  Chat on WhatsApp
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[#172554]">
                  {WHATSAPP_DISPLAY}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                  Message {profile.name} directly on WhatsApp to discuss your website idea or request
                  a custom quote.
                </p>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>

              {/* Direct Email Card */}
              <div className="mt-4 rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Direct Email
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-2 inline-flex items-center gap-2.5 font-display text-base font-bold text-[#172554] transition-colors hover:text-[#2563EB] break-all"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#2563EB]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 text-xs leading-relaxed text-[#64748B]">
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                <p>
                  <strong className="font-semibold text-[#172554]">Demo Mode Notice:</strong> The
                  inquiry form runs in interactive preview mode without a connected database—it
                  prepares your details so you can send them directly via WhatsApp or email.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Simple Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
              {submittedDemo ? (
                <div className="space-y-5 py-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DBEAFE] text-[#2563EB]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#172554]">
                    Inquiry Preview Ready (Demo Mode)
                  </h3>
                  <p className="text-sm leading-relaxed text-[#334155]">
                    Your details passed validation, {submittedDemo.fullName}. Because this
                    portfolio is currently running without backend database credentials, nothing
                    has been permanently saved on a server. Tap below to send this exact inquiry
                    directly to WEBNEX.CNG on WhatsApp!
                  </p>

                  <div className="space-y-1.5 rounded-2xl border border-[#E2E8F0] bg-[#F5F7FA] p-4 text-xs text-[#334155]">
                    <p>
                      <strong className="text-[#172554]">Business:</strong>{' '}
                      {submittedDemo.businessName}
                    </p>
                    <p>
                      <strong className="text-[#172554]">Website Type:</strong>{' '}
                      {submittedDemo.websiteType}
                    </p>
                    <p>
                      <strong className="text-[#172554]">Budget:</strong>{' '}
                      {submittedDemo.budgetRange}
                    </p>
                    <p>
                      <strong className="text-[#172554]">Notes:</strong>{' '}
                      {submittedDemo.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={whatsappWithFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send via WhatsApp Now</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedDemo(null)}
                      className="min-h-[46px] rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] px-5 py-2.5 text-sm font-semibold text-[#172554] hover:bg-[#DBEAFE] cursor-pointer"
                    >
                      Edit Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-bold text-[#172554]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="e.g. Aarav Sharma"
                        className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] px-4 py-3 text-sm text-[#172554] placeholder:text-[#64748B]/70 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs font-medium text-rose-600">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-bold text-[#172554]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@business.com"
                        className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] px-4 py-3 text-sm text-[#172554] placeholder:text-[#64748B]/70 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-rose-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-business"
                      className="block text-xs font-bold text-[#172554]"
                    >
                      Business Name *
                    </label>
                    <input
                      id="inquiry-business"
                      type="text"
                      value={form.businessName}
                      onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                      placeholder="e.g. Urban Roast Cafe / Personal Studio"
                      className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] px-4 py-3 text-sm text-[#172554] placeholder:text-[#64748B]/70 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                    {errors.businessName && (
                      <p className="mt-1 text-xs font-medium text-rose-600">
                        {errors.businessName}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-type"
                        className="block text-xs font-bold text-[#172554]"
                      >
                        Website Type
                      </label>
                      <select
                        id="inquiry-type"
                        value={form.websiteType}
                        onChange={(e) => setForm({ ...form, websiteType: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] px-4 py-3 text-sm text-[#172554] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      >
                        {!WEBSITE_TYPE_OPTIONS.includes(form.websiteType) && (
                          <option value={form.websiteType}>{form.websiteType}</option>
                        )}
                        {WEBSITE_TYPE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-budget"
                        className="block text-xs font-bold text-[#172554]"
                      >
                        Budget Range
                      </label>
                      <select
                        id="inquiry-budget"
                        value={form.budgetRange}
                        onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] px-4 py-3 text-sm text-[#172554] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      >
                        {!BUDGET_OPTIONS.includes(form.budgetRange) && (
                          <option value={form.budgetRange}>{form.budgetRange}</option>
                        )}
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-description"
                      className="block text-xs font-bold text-[#172554]"
                    >
                      Project Description *
                    </label>
                    <textarea
                      id="inquiry-description"
                      rows={4}
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="Tell me what your business does and which demo or features caught your eye..."
                      className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] px-4 py-3 text-sm text-[#172554] placeholder:text-[#64748B]/70 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                    {errors.description && (
                      <p className="mt-1 text-xs font-medium text-rose-600">
                        {errors.description}
                      </p>
                    )}
                  </div>

                  <MagneticButton
                    type="submit"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Preview &amp; Prepare Inquiry</span>
                  </MagneticButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
