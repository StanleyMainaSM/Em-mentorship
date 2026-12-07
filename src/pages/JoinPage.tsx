import React from 'react';
import { ArrowUpRight, MessageCircle, Mail, Users, Handshake, UserRound } from 'lucide-react';
import { ORGANIZATION } from '../data/organization';
import { PageId } from '../types/navigation';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

interface JoinPageProps {
  onNavigate: (page: PageId) => void;
}

const makeWhatsAppMessage = (message: string) =>
  `${ORGANIZATION.whatsappUrl}?text=${encodeURIComponent(message)}`;

export const JoinPage: React.FC<JoinPageProps> = ({ onNavigate }) => {
  const menteeMessage = makeWhatsAppMessage(
    `Hello EM Mentorship. I would like to learn how to join the WhatsApp group and receive information about the initiative's current activities. Please share the current group invitation details.`
  );
  const mentorMessage = makeWhatsAppMessage(
    `Hello EM Mentorship. I would like to make an exploratory enquiry about mentorship or volunteering. I understand this is an enquiry only and not a formal recruitment or approval process.`
  );
  const partnerMessage = makeWhatsAppMessage(
    `Hello EM Mentorship. I would like to make an exploratory enquiry about a possible collaboration. Please let me know whether this is something the initiative can discuss at its current stage.`
  );

  return (
    <div>
      <PageHeader
        currentPage="join"
        kicker="Connect with EM Mentorship"
        title="Find Your Way to Connect"
        subtitle="Young people can ask to join through the EM Mentorship WhatsApp group. Parents, prospective mentors and potential collaborators are also welcome to make an enquiry."
        onNavigate={onNavigate}
        siblingLinks={[
          { id: 'contact', label: 'Contact Us' },
          { id: 'join', label: 'Join EM Mentorship' },
        ]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="eyebrow text-[#9A7412]">A simple first step</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0B192C] sm:text-4xl">No application or registration process</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                There is currently no formal membership application, interview or selection process. If you are interested in joining as a young person, contact EM Mentorship and ask for the current WhatsApp group invitation. The direct WhatsApp link below opens a conversation with the organisation; it is not the group invitation link.
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              <article className="flex flex-col border border-[#D8C99F] bg-[#FBF8EF] p-6 sm:p-7">
                <div className="flex h-11 w-11 items-center justify-center border border-[#D8C99F] text-[#9A7412]"><Users className="h-5 w-5" /></div>
                <p className="mt-5 text-xs font-bold uppercase tracking-[.14em] text-[#9A7412]">For young people · Ages 13–23</p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#10233A]">Join the WhatsApp group</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">Send a message asking for the current group invitation and information about the initiative. If you are under 18, involve a parent or guardian in this first contact.</p>
                <a href={menteeMessage} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 bg-[#0B192C] px-4 text-xs font-bold uppercase tracking-[.1em] text-white transition hover:bg-[#173454]"><MessageCircle className="h-4 w-4" /> Ask for group invitation</a>
              </article>

              <article className="flex flex-col border border-[#E1E5EC] bg-white p-6 sm:p-7">
                <div className="flex h-11 w-11 items-center justify-center border border-[#E1E5EC] text-[#9A7412]"><UserRound className="h-5 w-5" /></div>
                <p className="mt-5 text-xs font-bold uppercase tracking-[.14em] text-[#9A7412]">Exploratory enquiry</p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#10233A]">Mentorship or volunteering</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">If you would like to discuss a possible way to contribute, contact the founder. This is an enquiry only; no formal volunteer recruitment or mentor approval process is currently represented here.</p>
                <a href={mentorMessage} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 border border-[#10233A] px-4 text-xs font-bold uppercase tracking-[.1em] text-[#10233A] transition hover:bg-[#F7F4ED]"><MessageCircle className="h-4 w-4" /> Make an enquiry</a>
              </article>

              <article className="flex flex-col border border-[#E1E5EC] bg-white p-6 sm:p-7">
                <div className="flex h-11 w-11 items-center justify-center border border-[#E1E5EC] text-[#9A7412]"><Handshake className="h-5 w-5" /></div>
                <p className="mt-5 text-xs font-bold uppercase tracking-[.14em] text-[#9A7412]">Exploratory enquiry</p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#10233A]">Potential collaboration</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">Parents, families, schools and community contacts can get in touch to discuss an idea. A message does not imply that a formal partnership programme or approval process is in place.</p>
                <a href={partnerMessage} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 border border-[#10233A] px-4 text-xs font-bold uppercase tracking-[.1em] text-[#10233A] transition hover:bg-[#F7F4ED]"><MessageCircle className="h-4 w-4" /> Discuss an idea</a>
              </article>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#07111F] py-14 text-white sm:py-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-7 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow text-[#E7CA74]">Need more information?</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold">Speak with EM Mentorship.</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/65">Use the verified contact details to ask questions before deciding whether to connect.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={ORGANIZATION.emailHref} className="inline-flex min-h-12 items-center gap-2 border border-white/25 px-5 text-xs font-bold uppercase tracking-[.1em] text-white hover:border-[#E7CA74] hover:text-[#E7CA74]"><Mail className="h-4 w-4" /> Email us</a>
            <button type="button" onClick={() => onNavigate('contact')} className="inline-flex min-h-12 items-center gap-2 bg-[#D4AF37] px-5 text-xs font-bold uppercase tracking-[.1em] text-[#07111F] hover:bg-[#E7CA74]">Contact details <ArrowUpRight className="h-4 w-4" /></button>
          </div>
        </div>
      </section>
    </div>
  );
};
