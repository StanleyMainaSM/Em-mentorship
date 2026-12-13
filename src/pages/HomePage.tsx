import React from 'react';
import {
  ArrowRight, BookOpen, Compass, GraduationCap, HeartHandshake,
  ShieldCheck, Sparkles, Users
} from 'lucide-react';
import { IMAGES, OFFICIAL_PROGRAMMES, ORGANIZATION, SEVEN_PILLARS } from '../data/organization';
import { PageId } from '../types/navigation';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

const PILLAR_ICONS = [Compass, GraduationCap, ShieldCheck, HeartHandshake, Users, Sparkles, BookOpen];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#F7F4ED]">
      {/* HERO */}
      <section className="relative isolate min-h-[460px] overflow-hidden bg-[#07111F] text-white sm:min-h-[540px] md:min-h-[690px] lg:min-h-[760px]">
        <div className="absolute inset-0 -z-20 bg-[#07111F]">
          <ResilientImage
            src={IMAGES.homeOne}
            alt="Elick Mungai Mongare (Minister Eric) speaking at the EM Mentorship podium in Nairobi"
            fallbackTitle="EM Mentorship"
            priority
            sizes="100vw"
            className="h-full w-full object-contain object-top md:object-cover md:object-[64%_18%] lg:object-[72%_18%]"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07111F]/92 via-[#07111F]/70 to-[#07111F]/25 md:from-[#07111F]/95 md:via-[#07111F]/78 md:to-[#07111F]/25" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07111F] via-[#07111F]/45 to-[#07111F]/25 md:from-[#07111F]/85 md:via-transparent md:to-[#07111F]/30" />
        <div className="absolute inset-0 -z-10 editorial-grain opacity-15" />

        <div className="mx-auto flex min-h-[460px] max-w-[1400px] items-center px-5 pb-12 pt-12 sm:min-h-[540px] sm:px-8 sm:pb-16 sm:pt-16 md:min-h-[690px] md:pb-20 md:pt-24 lg:min-h-[760px] lg:px-16">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-4 md:mb-8">
              <span className="gold-rule" />
              <p className="eyebrow text-[#E7CA74]">A youth mentorship initiative · Nairobi, Kenya</p>
            </div>
            <h1 className="max-w-4xl font-serif text-[clamp(2.5rem,9.5vw,3.35rem)] font-semibold leading-[.93] tracking-[-.035em] text-white sm:text-[clamp(3.1rem,7.4vw,6.9rem)] md:text-[clamp(3.35rem,7.4vw,6.9rem)] md:leading-[.91]">
              Nurturing <span className="text-[#E7CA74] italic">purpose.</span><br />
              Building character.<br />
              Shaping the future.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8 md:mt-8 md:text-lg md:text-white/80">
              Walking alongside young people as they grow in faith, discover who they are,
              develop their gifts, and prepare to make a meaningful difference.
            </p>
            <p className="mt-4 font-serif text-xl italic text-[#E7CA74] md:mt-5 md:text-2xl">“{ORGANIZATION.motto}”</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row md:mt-9">
              <button onClick={() => onNavigate('join')} className="group inline-flex min-h-14 items-center justify-center gap-3 bg-[#D4AF37] px-7 text-sm font-bold uppercase tracking-[.12em] text-[#07111F] transition hover:bg-[#F0D77F]">
                Join the mentorship <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button onClick={() => onNavigate('about')} className="inline-flex min-h-14 items-center justify-center border border-white/40 px-7 text-sm font-semibold uppercase tracking-[.12em] text-white transition hover:border-[#E7CA74] hover:text-[#E7CA74]">
                Discover our story
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden w-[min(43%,560px)] border-l border-t border-white/20 bg-[#0B192C]/85 p-7 backdrop-blur-md md:block lg:p-9">
          <p className="eyebrow text-[#E7CA74]">Our guiding belief</p>
          <p className="mt-3 max-w-md font-serif text-2xl leading-snug text-white lg:text-3xl">
            Every young person carries potential worth nurturing.
          </p>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="border-b border-[#E7E0D3] bg-[#F7F4ED]">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-6 px-5 py-8 sm:px-8 md:grid-cols-4 lg:px-16">
          <div><p className="eyebrow text-[#9A7412]">Our community</p><p className="mt-2 font-serif text-3xl font-semibold text-[#10233A]">50+</p><p className="mt-1 text-xs text-slate-600">Young people reached</p></div>
          <div><p className="eyebrow text-[#9A7412]">Who we serve</p><p className="mt-2 font-serif text-3xl font-semibold text-[#10233A]">13–23</p><p className="mt-1 text-xs text-slate-600">Years of age</p></div>
          <div><p className="eyebrow text-[#9A7412]">Our foundation</p><p className="mt-2 font-serif text-3xl font-semibold text-[#10233A]">Faith</p><p className="mt-1 text-xs text-slate-600">Biblical principles</p></div>
          <div><p className="eyebrow text-[#9A7412]">Our home</p><p className="mt-2 font-serif text-3xl font-semibold text-[#10233A]">Nairobi</p><p className="mt-1 text-xs text-slate-600">Kenya</p></div>
        </div>
      </section>

      {/* PURPOSE / ABOUT */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-16">
          <Reveal>
            <div className="relative">
              <div className="absolute -left-5 -top-5 h-28 w-28 border-l-2 border-t-2 border-[#D4AF37]" />
              <div className="relative aspect-[3/2] overflow-hidden bg-[#E8E1D3]">
                <ResilientImage
                  src={IMAGES.youthSession}
                  alt="Minister Eric speaking to seated young people during an EM Mentorship session"
                  fallbackTitle="Growing together"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-7 -right-4 max-w-[230px] bg-[#0B192C] p-5 text-white shadow-xl sm:-right-7 sm:p-7">
                <p className="font-serif text-3xl italic text-[#E7CA74]">Learn today.</p>
                <p className="mt-1 font-serif text-2xl">Lead tomorrow.</p>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div>
              <p className="eyebrow text-[#9A7412]">Who we are</p>
              <div className="gold-rule mt-4" />
              <h2 className="mt-6 max-w-xl font-serif text-4xl font-semibold leading-[1.05] text-[#10233A] sm:text-5xl lg:text-6xl">
                More than guidance. A journey of becoming.
              </h2>
              <p className="mt-7 text-base leading-8 text-slate-600">
                EM Mentorship is a Nairobi-based initiative committed to mentoring, guiding,
                teaching, encouraging, and equipping young people through biblical principles,
                practical life skills, character development, and meaningful relationships.
              </p>
              <p className="mt-4 text-base leading-8 text-slate-600">
                We believe that the right guidance, values, and support can help young people
                navigate today with confidence and step into tomorrow with purpose.
              </p>
              <button onClick={() => onNavigate('about')} className="mt-8 inline-flex items-center gap-3 border-b border-[#C59B27] pb-2 text-sm font-bold uppercase tracking-[.12em] text-[#10233A] transition hover:gap-5">
                Get to know EM Mentorship <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-8 border-l-2 border-[#D4AF37] pl-4 text-sm text-slate-500">
                Founded by <span className="font-semibold text-[#10233A]">Elick Mungai Mongare (Minister Eric)</span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SEVEN PILLARS */}
      <section className="bg-[#F0EDE5] py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-16">
          <Reveal>
            <div className="mb-14 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="eyebrow text-[#9A7412]">The foundation of our work</p>
                <div className="gold-rule mt-4" />
                <h2 className="mt-6 font-serif text-4xl font-semibold leading-none text-[#10233A] sm:text-5xl lg:text-6xl">Seven pillars.<br /><span className="italic text-[#A77C16]">One purposeful life.</span></h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-slate-600">
                Our mentorship framework supports the whole person—spiritually, academically,
                emotionally, socially, and practically.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-px bg-[#D8D0C0] sm:grid-cols-2 lg:grid-cols-4">
            {SEVEN_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index] || Compass;
              return (
                <Reveal key={pillar.id}>
                  <article className="group flex h-full min-h-[245px] flex-col bg-[#F7F4ED] p-7 transition-colors duration-300 hover:bg-[#0B192C] sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#A77C16] group-hover:text-[#E7CA74]">{pillar.index.padStart(2, '0')}</span>
                      <Icon className="h-5 w-5 text-[#A77C16] transition group-hover:text-[#E7CA74]" strokeWidth={1.5} />
                    </div>
                    <h3 className="mt-10 font-serif text-2xl font-semibold leading-tight text-[#10233A] transition group-hover:text-white">{pillar.title}</h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600 transition group-hover:text-white/65">{pillar.summary}</p>
                  </article>
                </Reveal>
              );
            })}
            <div className="flex min-h-[245px] flex-col justify-between bg-[#D4AF37] p-7 sm:p-8">
              <Sparkles className="h-6 w-6 text-[#10233A]" />
              <div>
                <p className="font-serif text-3xl font-semibold leading-tight text-[#10233A]">Discover what shapes us.</p>
                <button onClick={() => onNavigate('pillars')} className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em] text-[#10233A] hover:gap-4">Explore all pillars <ArrowRight className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMMES */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-16">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
              <div>
                <p className="eyebrow text-[#9A7412]">How we put purpose into practice</p>
                <div className="gold-rule mt-4" />
                <h2 className="mt-6 font-serif text-4xl font-semibold leading-none text-[#10233A] sm:text-5xl">Growth happens<br />through <i>action.</i></h2>
              </div>
              <p className="max-w-xl text-base leading-8 text-slate-600 lg:justify-self-end">
                Through mentorship gatherings, discipleship, life skills, leadership development,
                career guidance, and service, we create meaningful opportunities for young people
                to learn and grow.
              </p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {OFFICIAL_PROGRAMMES.slice(0, 6).map((programme) => (
              <Reveal key={programme.id}>
                <article className="lift-card flex h-full flex-col border border-[#E7E0D3] bg-[#FBFAF7] p-7">
                  <p className="font-mono text-xs text-[#A77C16]">{programme.index}</p>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[#10233A]">{programme.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{programme.description}</p>
                  <p className="mt-6 border-t border-[#E7E0D3] pt-4 text-[10px] font-bold uppercase tracking-[.16em] text-[#9A7412]">{programme.pillarConnection}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <button onClick={() => onNavigate('programmes')} className="inline-flex min-h-12 items-center gap-3 border border-[#10233A] px-7 text-xs font-bold uppercase tracking-[.13em] text-[#10233A] transition hover:bg-[#10233A] hover:text-white">
              View all programmes <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* APPROACH PHOTO BAND */}
      <section className="grid min-h-[520px] bg-[#0B192C] lg:grid-cols-2">
        <div className="relative min-h-[360px] overflow-hidden">
          <ResilientImage
            src={IMAGES.mentorTeaching}
            alt="Minister Eric speaking warmly with a microphone while teaching young people"
            fallbackTitle="A place to grow"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-[#07111F]/20" />
        </div>
        <div className="flex items-center px-7 py-16 text-white sm:px-12 lg:px-16 xl:px-24">
          <Reveal>
            <p className="eyebrow text-[#E7CA74]">Our approach</p>
            <div className="gold-rule mt-4" />
            <h2 className="mt-6 font-serif text-4xl font-semibold leading-[1.05] sm:text-5xl">Seen. Heard.<br /><i className="text-[#E7CA74]">Guided. Equipped.</i></h2>
            <p className="mt-6 max-w-lg text-sm leading-8 text-white/70">
              Mentorship begins with relationship. We make room for young people to be heard,
              learn with intention, receive guidance, and grow into their potential.
            </p>
            <button onClick={() => onNavigate('approach')} className="mt-8 inline-flex items-center gap-3 border-b border-[#D4AF37] pb-2 text-xs font-bold uppercase tracking-[.14em] text-white hover:gap-5">
              Explore our approach <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* REAL MOMENTS FROM OUR COMMUNITY */}
      <section className="border-b border-[#E7E0D3] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-16">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="eyebrow text-[#9A7412]">Moments in Nairobi</p>
                <div className="gold-rule mt-4" />
                <h2 className="mt-6 font-serif text-4xl font-semibold leading-[1.05] text-[#10233A] sm:text-5xl">
                  Mentorship in <i className="text-[#A77C16]">real life.</i>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="inline-flex items-center gap-3 self-start border-b border-[#C59B27] pb-2 text-xs font-bold uppercase tracking-[.13em] text-[#10233A] transition hover:gap-5 lg:self-auto"
              >
                View full photo gallery <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <Reveal>
              <figure className="group overflow-hidden border border-[#E7E0D3] bg-[#FBFAF7]">
                <div className="aspect-[3/2] overflow-hidden bg-[#0B192C]">
                  <ResilientImage
                    src={IMAGES.mentorshipGathering}
                    alt="Young people seated together during a periodic in-person mentorship gathering"
                    fallbackTitle="In-Person Mentorship"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="p-5">
                  <p className="eyebrow text-[#9A7412]">Periodic Gatherings</p>
                  <p className="mt-2 font-serif text-xl font-semibold text-[#10233A]">In-Person Mentorship Meetings</p>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">Announced when scheduled by the mentor for teaching, dialogue, and encouragement.</p>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal>
              <figure className="group overflow-hidden border border-[#E7E0D3] bg-[#FBFAF7]">
                <div className="aspect-[3/2] overflow-hidden bg-[#0B192C]">
                  <ResilientImage
                    src={IMAGES.mentorDialogue}
                    alt="Minister Eric engaging with youth during an interactive mentorship teaching session"
                    fallbackTitle="Interactive Guidance"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="p-5">
                  <p className="eyebrow text-[#9A7412]">Teaching &amp; Dialogue</p>
                  <p className="mt-2 font-serif text-xl font-semibold text-[#10233A]">Biblical &amp; Practical Wisdom</p>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">Equipping young people aged 13–23 with grounded truth and everyday life skills.</p>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal>
              <figure className="group overflow-hidden border border-[#E7E0D3] bg-[#FBFAF7]">
                <div className="aspect-[3/2] overflow-hidden bg-[#0B192C]">
                  <ResilientImage
                    src={IMAGES.communityPrayer}
                    alt="Minister Eric leading prayer alongside community members"
                    fallbackTitle="Spiritual Formation"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="p-5">
                  <p className="eyebrow text-[#9A7412]">Spiritual Grounding</p>
                  <p className="mt-2 font-serif text-xl font-semibold text-[#10233A]">Faith, Prayer &amp; Community</p>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">Walking together in faith, prayer, and ongoing encouragement on WhatsApp and TikTok.</p>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>


      {/* QUICK ANSWERS */}
      <section className="bg-[#F7F4ED] py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20 lg:px-16">
          <Reveal>
            <p className="eyebrow text-[#9A7412]">A few things to know</p>
            <div className="gold-rule mt-4" />
            <h2 className="mt-6 font-serif text-4xl font-semibold leading-[1.05] text-[#10233A] sm:text-5xl">Questions before you begin?</h2>
            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-600">Here are a few helpful details about EM Mentorship. If you need more information, reach out to the team directly.</p>
            <button onClick={() => onNavigate('contact')} className="mt-7 inline-flex items-center gap-2 border-b border-[#C59B27] pb-2 text-xs font-bold uppercase tracking-[.13em] text-[#10233A] hover:gap-4">Ask us a question <ArrowRight className="h-4 w-4" /></button>
          </Reveal>
          <div className="divide-y divide-[#DCD4C5] border-y border-[#DCD4C5]">
            <details className="group py-6" open>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-serif text-xl font-semibold text-[#10233A] marker:hidden sm:text-2xl">
                Who is EM Mentorship for?
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#C59B27] text-lg font-normal text-[#9A7412] transition group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">The initiative primarily serves young people aged 13–23. Parents, families, mentors, and community partners can also get in touch.</p>
            </details>
            <details className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-serif text-xl font-semibold text-[#10233A] marker:hidden sm:text-2xl">
                Where is the programme based?
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#C59B27] text-lg font-normal text-[#9A7412] transition group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">EM Mentorship is based in Nairobi, Kenya. Contact the founder for current programme and gathering details.</p>
            </details>
            <details className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-serif text-xl font-semibold text-[#10233A] marker:hidden sm:text-2xl">
                What guides the mentorship?
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#C59B27] text-lg font-normal text-[#9A7412] transition group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">The programme is grounded in biblical principles, practical life skills, character development, leadership, and meaningful relationships.</p>
            </details>
            <details className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-serif text-xl font-semibold text-[#10233A] marker:hidden sm:text-2xl">
                How do I express interest?
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#C59B27] text-lg font-normal text-[#9A7412] transition group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">Visit the Join EM Mentorship page to prepare an inquiry as a mentee, volunteer mentor, or potential collaborator. You can also contact the founder directly.</p>
            </details>
          </div>
        </div>
      </section>

      {/* FINAL INVITATION */}
      <section className="relative overflow-hidden bg-[#D4AF37] px-5 py-20 sm:px-8 sm:py-28">
        <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full border border-[#10233A]/15 sm:h-[500px] sm:w-[500px]" />
        <div className="absolute -right-4 -top-12 h-56 w-56 rounded-full border border-[#10233A]/15 sm:h-[380px] sm:w-[380px]" />
        <div className="relative mx-auto flex max-w-[1200px] flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow text-[#10233A]/70">Your journey can begin here</p>
            <h2 className="mt-5 font-serif text-5xl font-semibold leading-[.98] text-[#10233A] sm:text-6xl lg:text-7xl">The future is shaped<br /><i>one life at a time.</i></h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-[#10233A]/75">Take the first step. Connect with EM Mentorship and discover a community committed to growth, purpose, and becoming.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <button onClick={() => onNavigate('join')} className="inline-flex min-h-14 items-center justify-center gap-3 bg-[#0B192C] px-7 text-xs font-bold uppercase tracking-[.13em] text-white transition hover:bg-[#173454]">Join EM Mentorship <ArrowRight className="h-4 w-4" /></button>
            <a href={ORGANIZATION.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center border border-[#10233A]/35 px-7 text-xs font-bold uppercase tracking-[.13em] text-[#10233A] transition hover:bg-white/30">Talk to us on WhatsApp</a>
          </div>
        </div>
      </section>
    </div>
  );
};
