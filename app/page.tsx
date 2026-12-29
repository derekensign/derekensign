'use client';

import Image from 'next/image';
import { Archivo, Source_Serif_4 } from 'next/font/google';
import { AlertCircle, ArrowUpRight } from 'lucide-react';
import './site.css';
import { links, localOffer, projects, services } from './lib/content';
import { useContactForm } from './lib/useContactForm';
import { ThemeToggle } from './components/ThemeToggle';

const archivo = Archivo({
  subsets: ['latin'],
  weight: 'variable',
  axes: ['wdth'],
  variable: '--font-archivo',
});

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: 'variable',
  style: ['normal', 'italic'],
  variable: '--font-source-serif',
});


const figures = [
  { value: '5', label: 'products live right now' },
  { value: 'Austin, TX', label: 'where I work from' },
  { value: '1 day', label: 'to hear back from me' },
];

export default function Home() {
  const { formState, formData, updateField, handleSubmit } = useContactForm();

  return (
    <div className={`da ${archivo.variable} ${sourceSerif.variable} min-h-screen flex flex-col`}>
      {/* Nav: nameplate with tab bar on a 2px ink baseline */}
      <header className="sticky top-0 z-40 bg-[var(--paper)]">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-end justify-between border-b-2 border-[var(--ink)]">
          <a href="#" className="da-display text-[20px] sm:text-[22px] py-4 whitespace-nowrap order-1">
            Derek Ensign
          </a>
          {/* On phones the toggle shares the nameplate row and the tabs drop to a second row. */}
          <div className="order-2 sm:order-3 flex items-end">
            <ThemeToggle />
          </div>
          <nav className="da-sans flex gap-6 sm:gap-8 text-[15px] font-medium order-3 basis-full sm:basis-auto sm:order-2">
            <a href="#work" className="da-tab">Work</a>
            <a href="#services" className="da-tab">Services</a>
            <a href="#contact" className="da-tab">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero: one wide headline, a serif deck, and a ruled strip of figures */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 w-full">
        <h1 className="da-display text-[clamp(44px,7.2vw,108px)]">
          Built with you,<br className="hidden md:block" /> not just for you.
        </h1>
        <p className="mt-10 max-w-[62ch] text-[21px] leading-[1.5] text-[var(--ink-2)]">
          Software should start with a conversation, not a spec. I&apos;m Derek Ensign, a
          full-stack developer in Austin. Bring me the idea in your own words and we&apos;ll
          shape it together into a web app, dashboard or AI tool your people are glad to open.
        </p>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 border-y border-[var(--rule)]">
          {figures.map((figure, index) => (
            <div
              key={figure.label}
              className={`py-5 pr-6 ${index === 0 ? 'pl-4 border-l-[3px] border-[var(--ink)]' : 'sm:pl-6 sm:border-l border-[var(--rule)]'} ${index > 0 ? 'border-t sm:border-t-0 border-[var(--rule)]' : ''}`}
            >
              <div className="da-sans text-[30px] font-bold leading-none">{figure.value}</div>
              <div className="mt-2 text-[15px] text-[var(--ink-2)]">{figure.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Work: screenshot cards in the Briefing system. Hairline frames, captions below,
          no fills or shadows. The featured product takes the full width, the rest run two-up. */}
      <section id="work" className="max-w-6xl mx-auto px-6 py-16 w-full">
        <h2 className="da-sans text-[28px] font-bold pb-3 border-b border-[var(--ink)]">Work</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
          {projects.map((project) => (
            <a
              key={project.slug}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`da-card group block ${project.featured ? 'md:col-span-2' : ''}`}
            >
              {/* The featured card is wider, so it uses a shorter frame to keep it from towering. */}
              <div className={`da-frame relative aspect-[16/10] ${project.featured ? 'md:aspect-[2/1]' : ''}`}>
                <Image
                  src={project.image}
                  alt={`${project.name} screenshot`}
                  fill
                  sizes={project.featured ? '(max-width: 768px) 100vw, 1152px' : '(max-width: 768px) 100vw, 560px'}
                  className="object-cover object-top"
                  priority={project.featured}
                />
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1 items-baseline">
                <h3 className="da-sans text-[22px] font-semibold leading-tight">{project.name}</h3>
                <span className="da-sans text-[14px] text-[var(--ink-3)] inline-flex items-center gap-1 group-hover:text-[var(--ink)] transition-colors">
                  {project.domain}
                  <ArrowUpRight className="h-4 w-4" />
                </span>
                <p className="sm:col-span-2 text-[17px] text-[var(--ink-2)] max-w-[60ch]">{project.summary}</p>
                <p className="sm:col-span-2 da-sans text-[13px] text-[var(--ink-3)]">{project.stack.join(', ')}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Services: a four-column ruled strip, no cards */}
      <section id="services" className="max-w-6xl mx-auto px-6 py-16 w-full">
        <h2 className="da-sans text-[28px] font-bold pb-3 border-b border-[var(--ink)]">Services</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 border-y border-[var(--rule)]">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`py-7 ${index > 0 ? 'md:pl-6 md:border-l border-[var(--rule)] border-t md:border-t-0' : ''} md:pr-6`}
            >
              <h3 className="da-sans text-[20px] font-semibold leading-tight">{service.title}</h3>
              <p className="mt-3 text-[16px] text-[var(--ink-2)]">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Local businesses: the flat-price homepage offer. Outreach links here directly (#local-business). */}
      <section id="local-business" className="max-w-6xl mx-auto px-6 py-16 w-full scroll-mt-28 sm:scroll-mt-16">
        <h2 className="da-sans text-[28px] font-bold leading-tight pb-3 border-b border-[var(--ink)]">{localOffer.title}</h2>
        <p className="mt-8 max-w-[62ch] text-[21px] leading-[1.5]">{localOffer.intro}</p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 border-y border-[var(--rule)]">
          {localOffer.benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={`py-7 ${index > 0 ? 'md:pl-6 md:border-l border-[var(--rule)] border-t md:border-t-0' : ''} md:pr-6`}
            >
              <h3 className="da-sans text-[20px] font-semibold leading-tight">{benefit.title}</h3>
              <p className="mt-3 text-[16px] text-[var(--ink-2)]">{benefit.description}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-[62ch] text-[17px] text-[var(--ink-2)]">{localOffer.details}</p>
        <a href="#contact" className="da-sans mt-8 inline-block bg-[var(--ink)] text-[var(--paper)] font-semibold text-[15px] px-6 py-3">
          {localOffer.cta}
        </a>
      </section>

      {/* Contact: serif invitation on the left, underline-only form on the right */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-16 w-full">
        <h2 className="da-sans text-[28px] font-bold pb-3 border-b border-[var(--ink)]">Start a project</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-14">
          <div>
            <p className="text-[21px] leading-[1.5] text-[var(--ink)] max-w-[40ch]">
              Tell me what you&apos;re trying to build and who it&apos;s for. I&apos;ll reply within a day
              with questions, a rough shape, and an honest take on whether I&apos;m the right fit.
            </p>
            <ul className="da-sans mt-8 space-y-2 text-[15px]">
              <li>
                <a href={`mailto:${links.email}`} className="underline underline-offset-4 decoration-[var(--rule)] hover:decoration-[var(--ink)]">
                  {links.email}
                </a>
              </li>
              <li>
                <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-[var(--rule)] hover:decoration-[var(--ink)]">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={links.github} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-[var(--rule)] hover:decoration-[var(--ink)]">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
          <form onSubmit={handleSubmit} className="space-y-7">
            <div>
              <label htmlFor="a-name" className="da-sans block text-[13px] font-medium text-[var(--ink-2)]">Name</label>
              <input id="a-name" className="da-input" required value={formData.name} onChange={(e) => updateField('name', e.target.value)} />
            </div>
            <div>
              <label htmlFor="a-email" className="da-sans block text-[13px] font-medium text-[var(--ink-2)]">Email</label>
              <input id="a-email" type="email" className="da-input" required value={formData.email} onChange={(e) => updateField('email', e.target.value)} />
            </div>
            <div>
              <label htmlFor="a-message" className="da-sans block text-[13px] font-medium text-[var(--ink-2)]">What are you building?</label>
              <textarea id="a-message" rows={4} className="da-input resize-none" required value={formData.message} onChange={(e) => updateField('message', e.target.value)} />
            </div>
            <button
              type="submit"
              disabled={formState === 'sending' || formState === 'sent'}
              className="da-sans bg-[var(--ink)] text-[var(--paper)] font-semibold text-[15px] px-6 py-3 disabled:opacity-60"
            >
              {formState === 'sending' ? 'Sending' : formState === 'sent' ? 'Sent. Talk soon.' : 'Send message'}
            </button>
            {formState === 'error' && (
              <p className="da-sans text-[14px] text-[var(--danger)] flex items-center gap-1.5">
                <AlertCircle className="h-4 w-4" />
                The message didn&apos;t go through. Try again, or email me at{' '}
                <a href={`mailto:${links.email}`} className="underline underline-offset-4">{links.email}</a>.
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="mt-auto border-t border-[var(--rule)]">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-wrap justify-between gap-4 text-[14px] text-[var(--ink-3)]">
          <span>© {new Date().getFullYear()} Derek Ensign, Austin, Texas</span>
          <span className="da-sans">Built with Next.js. No tracking.</span>
        </div>
      </footer>
    </div>
  );
}
