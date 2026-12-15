import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      <section className="mx-auto max-w-[1380px] px-5 pb-20 pt-14 md:px-10 md:pb-28 md:pt-20">
        {/* Editorial Header */}
        <div className="grid gap-8 border-b border-[#D8D6D1] pb-10 md:grid-cols-[1.15fr_0.55fr] md:items-end md:pb-14">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
              <span className="h-px w-8 bg-[#B4834E]" />
              <span>Consultation &amp; Inquiries</span>
            </div>
            <h1 className="max-w-4xl font-display text-[clamp(2.5rem,5vw,4.8rem)] leading-[0.98] tracking-[-0.045em]">
              Let’s shape your brief
              <span className="block text-[#8E6234]">into lasting space.</span>
            </h1>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-[#5A606D] md:justify-self-end md:text-lg">
            Whether commissioning a private residence, hospitality retreat, commercial hub, or civic
            master plan, our senior studio team would be pleased to discuss your site.
          </p>
        </div>

        {/* Main 2-Column Studio Info + Consultation Form */}
        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Studio Offices & Direct Channels */}
          <aside className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#E2DFD7] bg-white p-6 md:p-8">
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                Studio Contact
              </p>
              <h2 className="mt-2 font-display text-2xl tracking-[-0.02em] md:text-3xl">
                Abhikarm — The Architect Studio
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5A606D]">
                Led by Co-Founders Ar. Anshu Singh and Ar. Prashant Pal Singh with practices across
                Lucknow and Delhi NCR since 1998.
              </p>

              <div className="mt-7 space-y-5 border-t border-[#E2DFD7] pt-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#8E6234]" />
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E6234] uppercase">
                      Head Studio · Lucknow
                    </p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-[#0B0F17]">
                      2/75A, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#8E6234]" />
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E6234] uppercase">
                      Direct Telephone
                    </p>
                    <div className="mt-1 flex flex-col gap-1 text-sm font-medium">
                      <a
                        href={`tel:${STUDIO_INFO.phone.replace(/\s+/g, '')}`}
                        className="text-[#0B0F17] transition-colors hover:text-[#8E6234]"
                      >
                        {STUDIO_INFO.phone}
                      </a>
                      <a
                        href="tel:+919628460460"
                        className="text-[#0B0F17] transition-colors hover:text-[#8E6234]"
                      >
                        +91 96284 60460
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#8E6234]" />
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E6234] uppercase">
                      Studio Email
                    </p>
                    <div className="mt-1 flex flex-col gap-1 text-sm font-medium">
                      <a
                        href={`mailto:${STUDIO_INFO.email}`}
                        className="break-all text-[#0B0F17] transition-colors hover:text-[#8E6234]"
                      >
                        {STUDIO_INFO.email}
                      </a>
                      <a
                        href="mailto:anshusingh11@yahoo.co.in"
                        className="break-all text-[#0B0F17] transition-colors hover:text-[#8E6234]"
                      >
                        anshusingh11@yahoo.co.in
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#8E6234]" />
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E6234] uppercase">
                      Studio Hours
                    </p>
                    <p className="mt-1 text-sm text-[#5A606D]">
                      Monday – Saturday · 10:00 AM to 6:30 PM IST
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Dark Quick Reference Strip */}
            <div className="rounded-2xl bg-[#0B0F17] p-6 text-white md:p-8">
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#E6C59C] uppercase">
                Looking through our archive first?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Explore built residences, hospitality retreats, civic campuses, and master plans
                before scheduling a site visit.
              </p>
              <div className="mt-5 flex flex-wrap gap-4">
                <Link
                  to="/work"
                  className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] text-[#F0CFA4] uppercase transition-colors hover:text-white"
                >
                  <span>View Portfolio</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/process"
                  className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] text-white/80 uppercase transition-colors hover:text-[#F0CFA4]"
                >
                  <span>Our 5-Stage Process</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Column: Project Consultation Form */}
          <div className="flex flex-col justify-center rounded-2xl border border-[#E2DFD7] bg-white p-6 md:p-10 lg:col-span-7">
            {submitted ? (
              <div className="flex flex-col items-center py-14 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0B0F17] text-white">
                  <Check className="h-6 w-6" />
                </div>
                <p className="mt-6 font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
                  Inquiry Received
                </p>
                <h2 className="mt-2 font-display text-3xl tracking-[-0.02em] md:text-4xl">
                  Thank you for reaching out.
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5A606D] md:text-base">
                  Our architectural team has received your project brief and will connect with you
                  shortly to schedule a consultation.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-8 border border-[#0B0F17] px-6 py-3 font-mono text-xs tracking-[0.14em] uppercase transition-colors hover:bg-[#0B0F17] hover:text-white cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <>
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
                  Project Brief Form
                </span>
                <h2 className="mt-2 font-display text-3xl tracking-[-0.02em] md:text-4xl">
                  Start a project conversation
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5A606D] md:text-base">
                  Share brief details about your site, typology, or schedule for a complimentary
                  initial consultation.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block font-mono text-[10px] tracking-[0.14em] text-[#5A606D] uppercase">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Full Name"
                        className="w-full rounded-lg border border-[#D8D4CA] bg-[#F7F6F2]/50 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0B0F17] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block font-mono text-[10px] tracking-[0.14em] text-[#5A606D] uppercase">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-lg border border-[#D8D4CA] bg-[#F7F6F2]/50 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0B0F17] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block font-mono text-[10px] tracking-[0.14em] text-[#5A606D] uppercase">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-[#D8D4CA] bg-[#F7F6F2]/50 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0B0F17] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block font-mono text-[10px] tracking-[0.14em] text-[#5A606D] uppercase">
                        Site / City Location
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Gomti Nagar, Lucknow / Noida"
                        className="w-full rounded-lg border border-[#D8D4CA] bg-[#F7F6F2]/50 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0B0F17] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block font-mono text-[10px] tracking-[0.14em] text-[#5A606D] uppercase">
                        Discipline / Scope
                      </label>
                      <select
                        defaultValue="Architecture"
                        className="w-full rounded-lg border border-[#D8D4CA] bg-[#F7F6F2]/50 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0B0F17] focus:bg-white"
                      >
                        <option value="Architecture">Residential / Commercial Architecture</option>
                        <option value="Interiors">Interior Architecture &amp; Fit-Out</option>
                        <option value="Vastu">Vastu &amp; Passive Climate Design</option>
                        <option value="UrbanPlanning">Urban &amp; Master Planning</option>
                        <option value="Landscaping">Landscaping &amp; Hill Retreats</option>
                        <option value="Turnkey">Turnkey Execution &amp; PMC</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-2 block font-mono text-[10px] tracking-[0.14em] text-[#5A606D] uppercase">
                        Approximate Area / Plot Size
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 3,200 sq.ft / 2 Acres"
                        className="w-full rounded-lg border border-[#D8D4CA] bg-[#F7F6F2]/50 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0B0F17] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block font-mono text-[10px] tracking-[0.14em] text-[#5A606D] uppercase">
                      Project Brief &amp; Timeline
                    </label>
                    <textarea
                      rows="4"
                      placeholder="Tell us about your vision, plot dimensions, expected timeline, or key requirements..."
                      className="w-full rounded-lg border border-[#D8D4CA] bg-[#F7F6F2]/50 px-4 py-3 text-sm outline-none transition-colors focus:border-[#0B0F17] focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B0F17] py-4 font-mono text-xs tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#B4834E] cursor-pointer"
                  >
                    <span>Send Inquiry</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
