import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import PageHero from '../components/PageHero';
import { RevealBlock } from '../components/ArchitecturalMotion';
import { STUDIO_INFO } from '../data/studioData';
import contactHeroImg from '../assets/war-museum/aerial-courtyard.jpg';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  location: '',
  discipline: 'Architecture',
  area: '',
  brief: '',
};

const EMAIL_REGEX =
  /^[a-zA-Z0-9]+([._%+-]?[a-zA-Z0-9]+)*@[a-zA-Z0-9]+([.-]?[a-zA-Z0-9]+)*\.[a-zA-Z]{2,10}$/;

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleNameChange = (e) => {
    const raw = e.target.value;
    const cleaned = raw
      .replace(/[^a-zA-Z\s]/g, '')
      .replace(/^\s+/, '')
      .replace(/\s{2,}/g, ' ')
      .slice(0, 60);

    setForm((prev) => ({ ...prev, name: cleaned }));
    setErrors((prev) => ({
      ...prev,
      name: /[^a-zA-Z\s]/.test(raw)
        ? 'Only letters and spaces are allowed in Your Name (no numbers or symbols).'
        : '',
    }));
  };

  const handlePhoneChange = (e) => {
    const raw = e.target.value;
    const digitsOnly = raw.replace(/\D/g, '');
    const startsInvalid = digitsOnly.length > 0 && !/^[6-9]/.test(digitsOnly);
    const cleaned = digitsOnly.replace(/^[^6-9]+/, '').slice(0, 10);

    setForm((prev) => ({ ...prev, phone: cleaned }));
    setErrors((prev) => ({
      ...prev,
      phone: startsInvalid
        ? 'Phone number must start with 6, 7, 8, or 9.'
        : '',
    }));
  };

  const handleEmailChange = (e) => {
    const cleaned = e.target.value
      .replace(/\s+/g, '')
      .replace(/[^a-zA-Z0-9._%+\-@]/g, '')
      .slice(0, 80);

    setForm((prev) => ({ ...prev, email: cleaned }));
    setErrors((prev) => ({ ...prev, email: '' }));
  };

  const handleLocationChange = (e) => {
    const cleaned = e.target.value
      .replace(/[^a-zA-Z0-9\s,.\-/]/g, '')
      .replace(/^\s+/, '')
      .slice(0, 80);

    setForm((prev) => ({ ...prev, location: cleaned }));
    setErrors((prev) => ({ ...prev, location: '' }));
  };

  const handleAreaChange = (e) => {
    const cleaned = e.target.value
      .replace(/[^a-zA-Z0-9\s,.\-/]/g, '')
      .replace(/^\s+/, '')
      .slice(0, 40);

    setForm((prev) => ({ ...prev, area: cleaned }));
    setErrors((prev) => ({ ...prev, area: '' }));
  };

  const handleBriefChange = (e) => {
    const cleaned = e.target.value
      .replace(/[^a-zA-Z0-9\s.,!?'"():;\-/&+]/g, '')
      .replace(/^\s+/, '')
      .slice(0, 500);

    setForm((prev) => ({ ...prev, brief: cleaned }));
    setErrors((prev) => ({ ...prev, brief: '' }));
  };

  const validateAll = () => {
    const nextErrors = {};
    const trimmedName = form.name.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.';
    } else if (trimmedName.length < 2 || !/^[a-zA-Z\s]+$/.test(trimmedName)) {
      nextErrors.name = 'Name must contain at least 2 letters (no numbers or symbols).';
    }

    if (!form.phone) {
      nextErrors.phone = 'Please enter your 10-digit mobile number.';
    } else if (!/^[6-9]\d{9}$/.test(form.phone)) {
      nextErrors.phone = 'Enter a valid 10-digit number starting with 6, 7, 8, or 9.';
    }

    const trimmedEmail = form.email.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address (e.g. name@example.com).';
    }

    if (form.location.trim() && !/[a-zA-Z]{2,}/.test(form.location.trim())) {
      nextErrors.location = 'Please enter a valid city or site location.';
    }

    if (form.area.trim() && !/[a-zA-Z0-9]/.test(form.area.trim())) {
      nextErrors.area = 'Please enter a valid plot size or approximate area.';
    }

    if (form.brief.trim() && !/[a-zA-Z]{3,}/.test(form.brief.trim())) {
      nextErrors.brief = 'Please describe your project requirements in words.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateAll()) return;
    setSubmitted(true);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      <PageHero
        image={contactHeroImg}
        imageAlt="Proposed War Memorial Museum courtyard master plan, Lucknow"
        projectCredit="War Memorial Museum Campus · Lucknow"
        breadcrumb="Contact Us"
        eyebrow="Consultation & Inquiries"
        title="Let’s shape your brief"
        accentTitle="into lasting space."
        description="Whether commissioning a residence, hospitality retreat, commercial hub, or civic master plan, connect with our studio team."
      />

      <section className="mx-auto max-w-[1380px] px-5 pb-20 pt-12 md:px-10 md:pb-28 md:pt-16">
        {/* Main 2-Column Studio Info + Consultation Form */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Studio Offices & Direct Channels */}
          <RevealBlock className="flex flex-col justify-between gap-6 lg:col-span-5">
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
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=2%2F75A%2C+Vibhuti+Khand%2C+Gomti+Nagar%2C+Lucknow%2C+Uttar+Pradesh"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-sm font-medium leading-relaxed text-[#0B0F17] transition-colors hover:text-[#8E6234]"
                    >
                      2/75A, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh
                    </a>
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
          </RevealBlock>

          {/* Right Column: Project Consultation Form */}
          <RevealBlock
            delay={0.08}
            className="flex flex-col justify-center rounded-2xl border border-[#E2DFD7] bg-white p-6 md:p-10 lg:col-span-7"
          >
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

                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block font-mono text-[10px] tracking-[0.14em] text-[#5A606D] uppercase">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={handleNameChange}
                        maxLength={60}
                        placeholder="Full Name (letters only)"
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full rounded-lg border bg-[#F7F6F2]/50 px-4 py-3 text-sm outline-none transition-colors focus:bg-white ${
                          errors.name
                            ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                            : 'border-[#D8D4CA] focus:border-[#0B0F17]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#B91C1C]">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label className="mb-2 block font-mono text-[10px] tracking-[0.14em] text-[#5A606D] uppercase">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        inputMode="numeric"
                        required
                        value={form.phone}
                        onChange={handlePhoneChange}
                        maxLength={10}
                        placeholder="10-digit mobile (6/7/8/9...)"
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full rounded-lg border bg-[#F7F6F2]/50 px-4 py-3 text-sm outline-none transition-colors focus:bg-white ${
                          errors.phone
                            ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                            : 'border-[#D8D4CA] focus:border-[#0B0F17]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#B91C1C]">{errors.phone}</p>
                      )}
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
                        value={form.email}
                        onChange={handleEmailChange}
                        maxLength={80}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full rounded-lg border bg-[#F7F6F2]/50 px-4 py-3 text-sm outline-none transition-colors focus:bg-white ${
                          errors.email
                            ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                            : 'border-[#D8D4CA] focus:border-[#0B0F17]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#B91C1C]">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label className="mb-2 block font-mono text-[10px] tracking-[0.14em] text-[#5A606D] uppercase">
                        Site / City Location
                      </label>
                      <input
                        type="text"
                        value={form.location}
                        onChange={handleLocationChange}
                        maxLength={80}
                        placeholder="e.g. Gomti Nagar, Lucknow / Noida"
                        aria-invalid={Boolean(errors.location)}
                        className={`w-full rounded-lg border bg-[#F7F6F2]/50 px-4 py-3 text-sm outline-none transition-colors focus:bg-white ${
                          errors.location
                            ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                            : 'border-[#D8D4CA] focus:border-[#0B0F17]'
                        }`}
                      />
                      {errors.location && (
                        <p className="mt-1.5 text-xs text-[#B91C1C]">{errors.location}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block font-mono text-[10px] tracking-[0.14em] text-[#5A606D] uppercase">
                        Discipline / Scope
                      </label>
                      <select
                        value={form.discipline}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, discipline: e.target.value }))
                        }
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
                        value={form.area}
                        onChange={handleAreaChange}
                        maxLength={40}
                        placeholder="e.g. 3,200 sq.ft / 2 Acres"
                        aria-invalid={Boolean(errors.area)}
                        className={`w-full rounded-lg border bg-[#F7F6F2]/50 px-4 py-3 text-sm outline-none transition-colors focus:bg-white ${
                          errors.area
                            ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                            : 'border-[#D8D4CA] focus:border-[#0B0F17]'
                        }`}
                      />
                      {errors.area && (
                        <p className="mt-1.5 text-xs text-[#B91C1C]">{errors.area}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <label className="block font-mono text-[10px] tracking-[0.14em] text-[#5A606D] uppercase">
                        Project Brief &amp; Timeline
                      </label>
                      <span className="font-mono text-[10px] text-[#5A606D]">
                        {form.brief.length}/500
                      </span>
                    </div>
                    <textarea
                      rows="4"
                      value={form.brief}
                      onChange={handleBriefChange}
                      maxLength={500}
                      placeholder="Tell us about your vision, plot dimensions, expected timeline, or key requirements..."
                      aria-invalid={Boolean(errors.brief)}
                      className={`w-full rounded-lg border bg-[#F7F6F2]/50 px-4 py-3 text-sm outline-none transition-colors focus:bg-white ${
                        errors.brief
                          ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                          : 'border-[#D8D4CA] focus:border-[#0B0F17]'
                      }`}
                    />
                    {errors.brief && (
                      <p className="mt-1.5 text-xs text-[#B91C1C]">{errors.brief}</p>
                    )}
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
          </RevealBlock>
        </div>
      </section>
    </main>
  );
}
