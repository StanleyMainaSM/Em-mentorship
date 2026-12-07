import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Send,
} from 'lucide-react';
import { ORGANIZATION } from '../data/organization';
import { PageId } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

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
  inquiryType: 'General Organizational Inquiry',
  message: '',
};

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>(
    {}
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<ContactFormState | null>(null);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedRecord({ ...form });
      setForm(INITIAL_FORM);
    }, 500);
  };

  return (
    <div>
      <PageHeader
        currentPage="contact"
        kicker="Nairobi Secretariat"
        title="Contact Us"
        subtitle="Reach out to EM Mentorship in Nairobi, Kenya for parent inquiries, school engagement, mentorship questions, or organizational briefings."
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
              {/* Contact Information Column */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7412] mb-2">
                    Direct Correspondence
                  </p>
                  <h2 className="font-serif text-3xl font-semibold text-[#0B192C]">
                    We welcome thoughtful inquiries.
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    Whether you are a young person aged 13–23, a parent or guardian, or
                    a school representative in Nairobi, our secretariat responds within
                    two working days.
                  </p>
                </div>

                <div className="border border-[#E1E5EC] rounded-md divide-y divide-[#E1E5EC] bg-[#F5F6F8]">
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
                        href={`mailto:${ORGANIZATION.email}`}
                        className="mt-1 inline-block text-sm font-semibold text-[#0B192C] hover:text-[#9A7412] transition-colors"
                      >
                        {ORGANIZATION.email}
                      </a>
                    </div>
                  </div>

                  <div className="p-5 flex items-start gap-3.5">
                    <Clock
                      className="w-5 h-5 text-[#9A7412] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-slate-500">
                        Response Hours
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#0B192C]">
                        {ORGANIZATION.officeHours}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border border-[#E1E5EC] rounded-md p-6 bg-white">
                  <p className="font-serif text-xl font-semibold text-[#0B192C]">
                    Looking to apply directly?
                  </p>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Use our structured application portal to register interest as a
                    mentee (ages 13–23) or volunteer mentor.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('join')}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#9A7412] hover:text-[#0B192C] transition-colors"
                  >
                    <span>Go to Join EM Mentorship</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Inquiry Form Column */}
              <div className="lg:col-span-7">
                {submittedRecord ? (
                  <div
                    role="status"
                    className="border border-[#C59B27] rounded-md p-8 sm:p-10 bg-[#F5F6F8]"
                  >
                    <div className="flex items-start gap-3.5">
                      <CheckCircle2
                        className="w-6 h-6 text-[#9A7412] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9A7412]">
                          Message Prepared
                        </p>
                        <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
                          Thank you, {submittedRecord.fullName}.
                        </h3>
                        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                          Your inquiry regarding{' '}
                          <span className="font-semibold text-[#0B192C]">
                            {submittedRecord.inquiryType}
                          </span>{' '}
                          has been recorded for follow-up at{' '}
                          <span className="font-semibold text-[#0B192C]">
                            {submittedRecord.email}
                          </span>
                          .
                        </p>

                        <div className="mt-6 p-4 bg-white border border-[#E1E5EC] rounded-md text-sm text-slate-700">
                          <p className="text-xs uppercase tracking-[0.1em] text-slate-500 mb-1.5">
                            Summary of Your Note
                          </p>
                          <p className="leading-relaxed">{submittedRecord.message}</p>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center gap-4">
                          <button
                            type="button"
                            onClick={() => setSubmittedRecord(null)}
                            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#132844] rounded-md transition-colors min-h-[44px]"
                          >
                            Send Another Inquiry
                          </button>
                          <a
                            href={`mailto:${ORGANIZATION.email}?subject=${encodeURIComponent(
                              submittedRecord.inquiryType
                            )}`}
                            className="text-sm font-semibold text-[#9A7412] hover:text-[#0B192C] transition-colors"
                          >
                            Open in Email Client
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="border border-[#E1E5EC] rounded-md p-6 sm:p-8 lg:p-10 bg-white space-y-6"
                  >
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#0B192C]">
                        Send an Inquiry
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        All fields marked with * are required.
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
                          placeholder="e.g. Wanjiku Mwangi"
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
                        <option>General Organizational Inquiry</option>
                        <option>Parent / Guardian Question</option>
                        <option>Mentee Programme Information</option>
                        <option>Volunteer Mentor Inquiry</option>
                        <option>School or Community Collaboration</option>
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
                        placeholder="Share your question or how we can assist you..."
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

                    <div className="pt-2 flex items-center justify-between gap-4">
                      <p className="text-xs text-slate-500">
                        Nairobi, Kenya &middot; {ORGANIZATION.motto}
                      </p>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#132844] rounded-md transition-colors min-h-[44px] disabled:opacity-60"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>{isSubmitting ? 'Submitting...' : 'Submit Inquiry'}</span>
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
