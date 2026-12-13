import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  User,
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import { ORGANIZATION } from '../data/organization';
import { PageId } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

const CONTACT_EMAIL = 'emmentorshipk@gmail.com';
const CONTACT_EMAIL_HREF = 'mailto:emmentorshipk@gmail.com';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

interface ContactFormState {
  fullName: string;
  email: string;
  inquiryType: string;
  message: string;
}

const INITIAL_FORM: ContactFormState = {
  fullName: '',
  email: '',
  inquiryType: 'General Mentorship Inquiry',
  message: '',
};

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>(
    {}
  );
  const [preparedPreview, setPreparedPreview] = useState<ContactFormState | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      nextErrors.message = 'Please include a brief message (at least 12 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePrepare = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setPreparedPreview({ ...form });
  };

  const buildEmailHref = (data: ContactFormState) => {
    const subject = `EM Mentorship Inquiry: ${data.inquiryType}`;
    const body = [
      `Hello ${ORGANIZATION.founderName},`,
      '',
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Topic: ${data.inquiryType}`,
      '',
      'Message:',
      data.message,
    ].join('\n');
    return `${CONTACT_EMAIL_HREF}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const buildWhatsAppHref = (data: ContactFormState) => {
    const text = [
      `Hello ${ORGANIZATION.founderName} (${ORGANIZATION.founderAlias}),`,
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Topic: ${data.inquiryType}`,
      `Message: ${data.message}`,
    ].join('\n');
    return `${ORGANIZATION.whatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div>
      <PageHeader
        currentPage="contact"
        kicker="Official Contact"
        title="Contact Us"
        subtitle="Reach Elick Mungai Mongare (Minister Eric) at EM Mentorship in Nairobi, Kenya for mentorship inquiries, parent conversations, or guidance support."
        onNavigate={onNavigate}
        siblingLinks={[
          { id: 'contact', label: 'Contact Us' },
          { id: 'join', label: 'Join EM Mentorship' },
        ]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Official Contact Information Column */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                    Founder &amp; Contact Person
                  </p>
                  <h2 className="font-serif text-3xl font-semibold text-[#0B192C]">
                    Direct Channels
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    Young people aged 13–23, parents, families, and community contacts
                    in Nairobi can connect directly via phone, WhatsApp, or email.
                  </p>
                </div>

                <div className="border border-[#E1E5EC] rounded-md divide-y divide-[#E1E5EC] bg-[#F5F6F8]">
                  <div className="p-5 flex items-start gap-3.5">
                    <User
                      className="w-5 h-5 text-[#9A7412] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-slate-500">
                        Contact Person
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#0B192C]">
                        {ORGANIZATION.founderName} ({ORGANIZATION.founderAlias})
                      </p>
                    </div>
                  </div>

                  <div className="p-5 flex items-start gap-3.5">
                    <Phone
                      className="w-5 h-5 text-[#9A7412] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-slate-500">
                        Phone / WhatsApp
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-3">
                        <a
                          href={ORGANIZATION.phoneHref}
                          className="text-sm font-semibold text-[#0B192C] hover:text-[#9A7412] transition-colors tabular-nums"
                        >
                          {ORGANIZATION.phoneDisplay}
                        </a>
                        <span aria-hidden="true" className="text-slate-400">
                          &middot;
                        </span>
                        <a
                          href={ORGANIZATION.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A7412] hover:text-[#0B192C] transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Message on WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 flex items-start gap-3.5">
                    <Mail
                      className="w-5 h-5 text-[#9A7412] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-slate-500">
                        Email
                      </p>
                      <a
                        href={CONTACT_EMAIL_HREF}
                        className="mt-1 inline-block text-sm font-semibold text-[#0B192C] hover:text-[#9A7412] transition-colors break-all"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                  </div>

                  <div className="p-5 flex items-start gap-3.5">
                    <MapPin
                      className="w-5 h-5 text-[#9A7412] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-slate-500">
                        Location
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#0B192C]">
                        {ORGANIZATION.location}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Official Social Links */}
                <div className="border border-[#E1E5EC] rounded-md p-6 bg-white space-y-3">
                  <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#9A7412]">
                    Social Media
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <a
                      href={ORGANIZATION.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#0B192C] hover:text-[#9A7412] transition-colors"
                    >
                      <span>Official TikTok</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <span aria-hidden="true" className="text-slate-300">
                      |
                    </span>
                    <a
                      href={ORGANIZATION.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#0B192C] hover:text-[#9A7412] transition-colors"
                    >
                      <span>WhatsApp Contact</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                  <p className="text-xs text-slate-500">
                    Other social media platforms (Instagram, YouTube): Official handles
                    not yet supplied.
                  </p>
                </div>

                <div className="border border-[#E1E5EC] rounded-md p-6 bg-white">
                  <p className="font-serif text-xl font-semibold text-[#0B192C]">
                    Want to connect or ask a question?
                  </p>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Use the Join EM Mentorship page to ask about the WhatsApp group or make an exploratory enquiry. There is no formal membership application.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('join')}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#9A7412] hover:text-[#0B192C] transition-colors"
                  >
                    <span>Find out how to connect</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Inquiry Form Preview Column */}
              <div className="lg:col-span-7">
                {preparedPreview ? (
                  <div
                    role="status"
                    className="border border-[#C59B27] rounded-md p-8 sm:p-10 bg-[#F5F6F8] space-y-6"
                  >
                    <div className="flex items-start gap-3">
                      <Info
                        className="w-5 h-5 text-[#9A7412] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9A7412]">
                          Demonstration Preview &mdash; Ready to Send
                        </p>
                        <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
                          Your inquiry is formatted, {preparedPreview.fullName}.
                        </h3>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                          This website does not yet send messages automatically through
                          a server database. Choose Email or WhatsApp below to deliver
                          your inquiry directly to {ORGANIZATION.founderName}.
                        </p>
                      </div>
                    </div>

                    <div className="p-4 bg-white border border-[#E1E5EC] rounded-md text-sm text-slate-700 space-y-2">
                      <p>
                        <span className="font-semibold text-[#0B192C]">Topic:</span>{' '}
                        {preparedPreview.inquiryType}
                      </p>
                      <p>
                        <span className="font-semibold text-[#0B192C]">From:</span>{' '}
                        {preparedPreview.fullName} ({preparedPreview.email})
                      </p>
                      <p className="pt-2 border-t border-[#E1E5EC] leading-relaxed">
                        {preparedPreview.message}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildEmailHref(preparedPreview)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#132844] rounded-md transition-colors min-h-[44px]"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Send via Email</span>
                      </a>
                      <a
                        href={buildWhatsAppHref(preparedPreview)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B192C] bg-[#D4AF37] hover:bg-[#E7CA74] rounded-md transition-colors min-h-[44px]"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setPreparedPreview(null)}
                        className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-[#0B192C] underline min-h-[44px]"
                      >
                        Edit Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handlePrepare}
                    noValidate
                    className="border border-[#E1E5EC] rounded-md p-6 sm:p-8 lg:p-10 bg-white space-y-6"
                  >
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#0B192C]">
                        Prepare an Inquiry
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                        Form Preview: Validating this form prepares your message so you
                        can send it directly to {CONTACT_EMAIL} or WhatsApp{' '}
                        <span className="tabular-nums">{ORGANIZATION.phoneDisplay}</span>.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-[#0B192C] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => {
                            setForm({ ...form, fullName: e.target.value });
                            if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                          }}
                          aria-invalid={Boolean(errors.fullName)}
                          placeholder="Your full name"
                          className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0B192C] ${
                            errors.fullName ? 'border-red-600' : 'border-[#E1E5EC]'
                          }`}
                        />
                        {errors.fullName && (
                          <p
                            role="alert"
                            className="mt-1.5 flex items-center gap-1 text-xs text-red-700"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-[#0B192C] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          aria-invalid={Boolean(errors.email)}
                          placeholder="you@example.com"
                          className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0B192C] ${
                            errors.email ? 'border-red-600' : 'border-[#E1E5EC]'
                          }`}
                        />
                        {errors.email && (
                          <p
                            role="alert"
                            className="mt-1.5 flex items-center gap-1 text-xs text-red-700"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-type"
                        className="block text-sm font-medium text-[#0B192C] mb-1.5"
                      >
                        Inquiry Topic
                      </label>
                      <select
                        id="contact-type"
                        value={form.inquiryType}
                        onChange={(e) =>
                          setForm({ ...form, inquiryType: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#E1E5EC] bg-white text-[#0B192C]"
                      >
                        <option>General Mentorship Inquiry</option>
                        <option>Parent / Family Engagement Question</option>
                        <option>Guidance and Counselling Inquiry</option>
                        <option>Volunteer Mentor Inquiry</option>
                        <option>School or Community Outreach</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-[#0B192C] mb-1.5"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        aria-invalid={Boolean(errors.message)}
                        placeholder="Share your question or how EM Mentorship can assist..."
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0B192C] ${
                          errors.message ? 'border-red-600' : 'border-[#E1E5EC]'
                        }`}
                      />
                      {errors.message && (
                        <p
                          role="alert"
                          className="mt-1.5 flex items-center gap-1 text-xs text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E1E5EC]">
                      <p className="text-xs text-slate-500">
                        {ORGANIZATION.location} &middot; {ORGANIZATION.motto}
                      </p>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#132844] rounded-md transition-colors min-h-[44px]"
                      >
                        <span>Prepare Inquiry</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
