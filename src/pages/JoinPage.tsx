import React, { useState } from 'react';
import { AlertCircle, ArrowRight, Info, Mail, MessageCircle } from 'lucide-react';
import { ORGANIZATION, SEVEN_PILLARS } from '../data/organization';
import { PageId } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

interface JoinPageProps {
  onNavigate: (page: PageId) => void;
}

type JoinTrack = 'mentee' | 'mentor' | 'partner';

interface JoinFormState {
  fullName: string;
  email: string;
  phone: string;
  areaInNairobi: string;
  ageBand: '13-15' | '16-18' | '19-23';
  guardianName: string;
  guardianContact: string;
  preferredPillar: string;
  motivation: string;
  institutionName: string;
}

const INITIAL_JOIN: JoinFormState = {
  fullName: '',
  email: '',
  phone: '',
  areaInNairobi: '',
  ageBand: '16-18',
  guardianName: '',
  guardianContact: '',
  preferredPillar: SEVEN_PILLARS[0].title,
  motivation: '',
  institutionName: '',
};

export const JoinPage: React.FC<JoinPageProps> = ({ onNavigate }) => {
  const [track, setTrack] = useState<JoinTrack>('mentee');
  const [form, setForm] = useState<JoinFormState>(INITIAL_JOIN);
  const [errors, setErrors] = useState<Partial<Record<keyof JoinFormState, string>>>({});
  const [preparedPreview, setPreparedPreview] = useState<{
    track: JoinTrack;
    data: JoinFormState;
  } | null>(null);

  const requiresGuardian = track === 'mentee' && form.ageBand !== '19-23';

  const validate = (): boolean => {
    const next: Partial<Record<keyof JoinFormState, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      next.phone = 'Please provide a contact phone or WhatsApp number.';
    }
    if (requiresGuardian) {
      if (!form.guardianName.trim()) {
        next.guardianName = 'Parent or guardian name is required for applicants under 18.';
      }
      if (!form.guardianContact.trim()) {
        next.guardianContact = 'Parent or guardian phone or email is required.';
      }
    }
    if (track === 'partner' && !form.institutionName.trim()) {
      next.institutionName = 'Please provide your school, church, or organization name.';
    }
    if (!form.motivation.trim() || form.motivation.trim().length < 15) {
      next.motivation = 'Please share a brief statement (at least 15 characters).';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handlePrepare = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setPreparedPreview({ track, data: { ...form } });
  };

  const formatSummaryLines = (payload: { track: JoinTrack; data: JoinFormState }) => {
    const trackLabel =
      payload.track === 'mentee'
        ? `Mentee Inquiry (Ages ${payload.data.ageBand})`
        : payload.track === 'mentor'
        ? 'Volunteer Mentor Inquiry'
        : 'School / Community Collaboration Inquiry';

    const lines = [
      `Hello ${ORGANIZATION.founderName} (${ORGANIZATION.founderAlias}),`,
      '',
      `Pathway: ${trackLabel}`,
      `Name: ${payload.data.fullName}`,
      `Email: ${payload.data.email}`,
      `Phone: ${payload.data.phone}`,
    ];
    if (payload.data.areaInNairobi.trim()) {
      lines.push(`Area in Nairobi: ${payload.data.areaInNairobi.trim()}`);
    }
    if (payload.track === 'mentee' && payload.data.ageBand !== '19-23') {
      lines.push(`Parent/Guardian: ${payload.data.guardianName}`);
      lines.push(`Guardian Contact: ${payload.data.guardianContact}`);
    }
    if (payload.track === 'mentor') {
      lines.push(`Pillar Alignment: ${payload.data.preferredPillar}`);
    }
    if (payload.track === 'partner') {
      lines.push(`Institution: ${payload.data.institutionName}`);
    }
    lines.push('', 'Statement:', payload.data.motivation);
    return lines.join('\n');
  };

  return (
    <div>
      <PageHeader
        currentPage="join"
        kicker="Participate in Nairobi"
        title="Join EM Mentorship"
        subtitle="Prepare an inquiry to join EM Mentorship as a young person aged 13–23, volunteer as a mentor, or connect your school or family."
        onNavigate={onNavigate}
        siblingLinks={[
          { id: 'contact', label: 'Contact Us' },
          { id: 'join', label: 'Join EM Mentorship' },
        ]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3 border border-[#D8C99F] bg-[#FBF8EF] px-5 py-4 text-sm leading-6 text-[#394454]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#9A7412]" aria-hidden="true" />
            <p><strong className="text-[#10233A]">Privacy and safeguarding:</strong> Your answers stay in this page until you choose to prepare and send an inquiry through your own email or WhatsApp account. This form does not submit or store applications on a server. Applicants under 18 should complete this with a parent or guardian and involve them before sending.</p>
          </div>
          <Reveal>
            {/* Track Selector */}
            <div className="mb-8">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9A7412] mb-3">
                Select Participation Pathway
              </p>
              <div
                role="tablist"
                aria-label="Select application pathway"
                className="grid grid-cols-1 sm:grid-cols-3 gap-3"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={track === 'mentee'}
                  onClick={() => {
                    setTrack('mentee');
                    setErrors({});
                    setPreparedPreview(null);
                  }}
                  className={`text-left p-5 rounded-md border transition-colors ${
                    track === 'mentee'
                      ? 'bg-[#0B192C] text-white border-[#0B192C]'
                      : 'bg-[#F5F6F8] text-[#0B192C] border-[#E1E5EC] hover:border-[#C59B27]'
                  }`}
                >
                  <p
                    className={`text-xs font-mono tabular-nums ${
                      track === 'mentee' ? 'text-[#E7CA74]' : 'text-[#9A7412]'
                    }`}
                  >
                    Ages 13–23
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold">
                    Join as a Mentee
                  </p>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={track === 'mentor'}
                  onClick={() => {
                    setTrack('mentor');
                    setErrors({});
                    setPreparedPreview(null);
                  }}
                  className={`text-left p-5 rounded-md border transition-colors ${
                    track === 'mentor'
                      ? 'bg-[#0B192C] text-white border-[#0B192C]'
                      : 'bg-[#F5F6F8] text-[#0B192C] border-[#E1E5EC] hover:border-[#C59B27]'
                  }`}
                >
                  <p
                    className={`text-xs font-mono ${
                      track === 'mentor' ? 'text-[#E7CA74]' : 'text-[#9A7412]'
                    }`}
                  >
                    Service &amp; Discipleship
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold">
                    Volunteer as a Mentor
                  </p>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={track === 'partner'}
                  onClick={() => {
                    setTrack('partner');
                    setErrors({});
                    setPreparedPreview(null);
                  }}
                  className={`text-left p-5 rounded-md border transition-colors ${
                    track === 'partner'
                      ? 'bg-[#0B192C] text-white border-[#0B192C]'
                      : 'bg-[#F5F6F8] text-[#0B192C] border-[#E1E5EC] hover:border-[#C59B27]'
                  }`}
                >
                  <p
                    className={`text-xs font-mono ${
                      track === 'partner' ? 'text-[#E7CA74]' : 'text-[#9A7412]'
                    }`}
                  >
                    Schools &amp; Families
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold">
                    Collaborate With Us
                  </p>
                </button>
              </div>
            </div>

            {/* Demonstration Preview Screen or Form */}
            {preparedPreview ? (
              <div
                role="status"
                className="border border-[#C59B27] rounded-md p-8 sm:p-10 bg-[#F5F6F8]"
              >
                <div className="flex items-start gap-4">
                  <Info
                    className="w-6 h-6 text-[#9A7412] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9A7412]">
                      Demonstration Preview &mdash; Not Automatically Submitted
                    </p>
                    <h2 className="mt-1 font-serif text-3xl font-semibold text-[#0B192C]">
                      Application summary prepared, {preparedPreview.data.fullName}.
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      Online form storage is not yet active on this site. Please send
                      your prepared details directly to {ORGANIZATION.founderName} (
                      {ORGANIZATION.founderAlias}) using Email or WhatsApp below.
                    </p>

                    <dl className="mt-6 bg-white border border-[#E1E5EC] rounded-md divide-y divide-[#E1E5EC] text-sm">
                      <div className="px-4 py-3 flex justify-between gap-4">
                        <dt className="text-slate-500">Applicant</dt>
                        <dd className="font-semibold text-[#0B192C]">
                          {preparedPreview.data.fullName}
                        </dd>
                      </div>
                      <div className="px-4 py-3 flex justify-between gap-4">
                        <dt className="text-slate-500">Email</dt>
                        <dd className="font-semibold text-[#0B192C]">
                          {preparedPreview.data.email}
                        </dd>
                      </div>
                      <div className="px-4 py-3 flex justify-between gap-4">
                        <dt className="text-slate-500">Phone / WhatsApp</dt>
                        <dd className="font-semibold text-[#0B192C] tabular-nums">
                          {preparedPreview.data.phone}
                        </dd>
                      </div>
                      {preparedPreview.track === 'mentee' && (
                        <div className="px-4 py-3 flex justify-between gap-4">
                          <dt className="text-slate-500">Age Bracket</dt>
                          <dd className="font-semibold text-[#0B192C] tabular-nums">
                            {preparedPreview.data.ageBand} Years
                          </dd>
                        </div>
                      )}
                    </dl>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <a
                        href={`${ORGANIZATION.emailHref}?subject=${encodeURIComponent(
                          `EM Mentorship Inquiry — ${preparedPreview.data.fullName}`
                        )}&body=${encodeURIComponent(formatSummaryLines(preparedPreview))}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#132844] rounded-md transition-colors min-h-[44px]"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Send via Email</span>
                      </a>
                      <a
                        href={`${ORGANIZATION.whatsappUrl}?text=${encodeURIComponent(
                          formatSummaryLines(preparedPreview)
                        )}`}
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
                        Edit Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handlePrepare}
                noValidate
                className="border border-[#E1E5EC] rounded-md p-6 sm:p-8 lg:p-10 bg-white space-y-6"
              >
                <div className="pb-4 border-b border-[#E1E5EC]">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C]">
                    {track === 'mentee'
                      ? 'Mentee Inquiry Form (Ages 13–23)'
                      : track === 'mentor'
                      ? 'Volunteer Mentor Inquiry Form'
                      : 'School, Church & Community Collaboration'}
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                    Form Preview: Completing this form validates your details and
                    prepares a summary to send directly to {ORGANIZATION.founderName} (
                    {ORGANIZATION.email} /{' '}
                    <span className="tabular-nums">{ORGANIZATION.phoneDisplay}</span>).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="join-fullname"
                      className="block text-sm font-medium text-[#0B192C] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="join-fullname"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm({ ...form, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      aria-invalid={Boolean(errors.fullName)}
                      placeholder="Full name"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0B192C] ${
                        errors.fullName ? 'border-red-600' : 'border-[#E1E5EC]'
                      }`}
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="join-email"
                      className="block text-sm font-medium text-[#0B192C] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="join-email"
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
                      <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="join-phone"
                      className="block text-sm font-medium text-[#0B192C] mb-1.5"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="join-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      placeholder="+254 7XX XXX XXX"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0B192C] ${
                        errors.phone ? 'border-red-600' : 'border-[#E1E5EC]'
                      }`}
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="join-area"
                      className="block text-sm font-medium text-[#0B192C] mb-1.5"
                    >
                      Area in Nairobi
                    </label>
                    <input
                      id="join-area"
                      type="text"
                      value={form.areaInNairobi}
                      onChange={(e) => setForm({ ...form, areaInNairobi: e.target.value })}
                      placeholder="e.g. Nairobi estate or school area"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#E1E5EC] bg-white text-[#0B192C]"
                    />
                  </div>
                </div>

                {track === 'mentee' && (
                  <div className="space-y-5 pt-2">
                    <div>
                      <span className="block text-sm font-medium text-[#0B192C] mb-2">
                        Age Group *
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {(['13-15', '16-18', '19-23'] as const).map((band) => (
                          <button
                            key={band}
                            type="button"
                            onClick={() => setForm({ ...form, ageBand: band })}
                            className={`px-4 py-3 text-sm font-medium rounded-md border transition-colors tabular-nums min-h-[44px] ${
                              form.ageBand === band
                                ? 'bg-[#0B192C] text-white border-[#0B192C]'
                                : 'bg-[#F5F6F8] text-[#0B192C] border-[#E1E5EC] hover:border-[#C59B27]'
                            }`}
                          >
                            Ages {band}
                          </button>
                        ))}
                      </div>
                    </div>

                    {requiresGuardian && (
                      <div className="bg-[#F5F6F8] border border-[#E1E5EC] rounded-md p-5 space-y-4">
                        <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#9A7412]">
                          Parent / Guardian Details (Required Under Age 18)
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="guardian-name"
                              className="block text-sm font-medium text-[#0B192C] mb-1.5"
                            >
                              Parent / Guardian Name *
                            </label>
                            <input
                              id="guardian-name"
                              type="text"
                              value={form.guardianName}
                              onChange={(e) => {
                                setForm({ ...form, guardianName: e.target.value });
                                if (errors.guardianName)
                                  setErrors({ ...errors, guardianName: undefined });
                              }}
                              aria-invalid={Boolean(errors.guardianName)}
                              className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0B192C] ${
                                errors.guardianName ? 'border-red-600' : 'border-[#E1E5EC]'
                              }`}
                            />
                            {errors.guardianName && (
                              <p role="alert" className="mt-1.5 text-xs text-red-700">
                                {errors.guardianName}
                              </p>
                            )}
                          </div>
                          <div>
                            <label
                              htmlFor="guardian-contact"
                              className="block text-sm font-medium text-[#0B192C] mb-1.5"
                            >
                              Parent / Guardian Phone or Email *
                            </label>
                            <input
                              id="guardian-contact"
                              type="text"
                              value={form.guardianContact}
                              onChange={(e) => {
                                setForm({ ...form, guardianContact: e.target.value });
                                if (errors.guardianContact)
                                  setErrors({ ...errors, guardianContact: undefined });
                              }}
                              aria-invalid={Boolean(errors.guardianContact)}
                              className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0B192C] ${
                                errors.guardianContact ? 'border-red-600' : 'border-[#E1E5EC]'
                              }`}
                            />
                            {errors.guardianContact && (
                              <p role="alert" className="mt-1.5 text-xs text-red-700">
                                {errors.guardianContact}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {track === 'mentor' && (
                  <div>
                    <label
                      htmlFor="mentor-pillar"
                      className="block text-sm font-medium text-[#0B192C] mb-1.5"
                    >
                      Official Pillar of Alignment
                    </label>
                    <select
                      id="mentor-pillar"
                      value={form.preferredPillar}
                      onChange={(e) =>
                        setForm({ ...form, preferredPillar: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#E1E5EC] bg-white text-[#0B192C]"
                    >
                      {SEVEN_PILLARS.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.index}. {p.title}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {track === 'partner' && (
                  <div>
                    <label
                      htmlFor="partner-institution"
                      className="block text-sm font-medium text-[#0B192C] mb-1.5"
                    >
                      School, Church, or Organization Name *
                    </label>
                    <input
                      id="partner-institution"
                      type="text"
                      value={form.institutionName}
                      onChange={(e) => {
                        setForm({ ...form, institutionName: e.target.value });
                        if (errors.institutionName)
                          setErrors({ ...errors, institutionName: undefined });
                      }}
                      aria-invalid={Boolean(errors.institutionName)}
                      placeholder="Name of school or organization"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0B192C] ${
                        errors.institutionName ? 'border-red-600' : 'border-[#E1E5EC]'
                      }`}
                    />
                    {errors.institutionName && (
                      <p role="alert" className="mt-1.5 text-xs text-red-700">
                        {errors.institutionName}
                      </p>
                    )}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="join-motivation"
                    className="block text-sm font-medium text-[#0B192C] mb-1.5"
                  >
                    {track === 'mentee'
                      ? 'What areas would you like to grow in through EM Mentorship? *'
                      : track === 'mentor'
                      ? 'Briefly share your background and heart for mentoring youth (13–23) *'
                      : 'How would your school or community group like to collaborate with EM Mentorship? *'}
                  </label>
                  <textarea
                    id="join-motivation"
                    rows={4}
                    value={form.motivation}
                    onChange={(e) => {
                      setForm({ ...form, motivation: e.target.value });
                      if (errors.motivation) setErrors({ ...errors, motivation: undefined });
                    }}
                    aria-invalid={Boolean(errors.motivation)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0B192C] ${
                      errors.motivation ? 'border-red-600' : 'border-[#E1E5EC]'
                    }`}
                  />
                  {errors.motivation && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.motivation}</span>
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
                    <span>Prepare Application Summary</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
};
