import { useState } from 'react';
import { Check, X } from 'lucide-react';
import toast from 'react-hot-toast';
import PageHero from '../components/PageHero';
import TrustedClientsVertical from '../components/TrustedClientsVertical';
import { RevealBlock } from '../components/ArchitecturalMotion';
import { STUDIO_INFO } from '../data/studioData';
import { submitContactInquiry } from '../Api/contactApi';
import contactHeroImg from '../assets/war-museum/aerial-courtyard.webp';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  message: '',
};

const EMAIL_REGEX =
  /^[a-zA-Z0-9]+([._%+-]?[a-zA-Z0-9]+)*@[a-zA-Z0-9]+([.-]?[a-zA-Z0-9]+)*\.[a-zA-Z]{2,10}$/;

const MAP_EMBED_URL =
  'https://www.google.com/maps?q=Abhikarm+The+Architect+Studio,+2/75A,+Vibhuti+Khand,+Gomti+Nagar,+Lucknow,+Uttar+Pradesh&output=embed';

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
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
        ? 'Only letters and spaces are allowed in Your Name.'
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
      phone: startsInvalid ? 'Phone number must start with 6, 7, 8, or 9.' : '',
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

  const handleMessageChange = (e) => {
    const cleaned = e.target.value
      .replace(/[^a-zA-Z0-9\s.,!?'"():;\-/&+]/g, '')
      .replace(/^\s+/, '')
      .slice(0, 500);

    setForm((prev) => ({ ...prev, message: cleaned }));
    setErrors((prev) => ({ ...prev, message: '' }));
  };

  const validateAll = () => {
    const nextErrors = {};
    const trimmedName = form.name.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.';
    } else if (trimmedName.length < 2 || !/^[a-zA-Z\s]+$/.test(trimmedName)) {
      nextErrors.name = 'Name must contain at least 2 letters.';
    }

    if (!form.phone) {
      nextErrors.phone = 'Please enter your 10-digit mobile number.';
    } else if (!/^[6-9]\d{9}$/.test(form.phone)) {
      nextErrors.phone = 'Enter a valid 10-digit number starting with 6–9.';
    }

    const trimmedEmail = form.email.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (form.message.trim() && !/[a-zA-Z]{2,}/.test(form.message.trim())) {
      nextErrors.message = 'Please write a short message in words.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (!validateAll()) {
      toast.error('Please check the highlighted fields before submitting.', {
        style: {
          background: '#0B0F17',
          color: '#F7F6F2',
          border: '1px solid #B91C1C',
          fontSize: '13px',
        },
      });
      return;
    }

    const clientName = form.name.trim();
    setSubmitError('');
    setSubmitting(true);

    try {
      await submitContactInquiry({
        name: clientName,
        phone: form.phone.trim(),
        email: form.email.trim(),
        location: '',
        discipline: 'Architecture',
        otherDiscipline: '',
        area: '',
        brief: form.message.trim(),
      });

      toast.custom(
        (t) => (
          <div
            className={`pointer-events-auto flex w-full max-w-sm items-start gap-3.5 border border-[#B4834E]/60 bg-[#0B0F17] p-4 text-[#F7F6F2] shadow-[0_20px_50px_-15px_rgba(11,15,23,0.6)] transition-all duration-300 ${
              t.visible ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
            }`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#B4834E] text-white">
              <Check className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#E6C59C] uppercase">
                Inquiry Submitted
              </p>
              <p className="mt-0.5 text-sm font-medium text-white">Thank you, {clientName}!</p>
              <p className="mt-0.5 text-xs leading-relaxed text-white/75">
                Your message has been received. Our studio team will reach out shortly.
              </p>
            </div>
            <button
              type="button"
              onClick={() => toast.dismiss(t.id)}
              aria-label="Close notification"
              className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center text-white/60 transition-colors hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ),
        { duration: 4500 }
      );

      setSubmitted(true);
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      if (err.errors && typeof err.errors === 'object') {
        setErrors((prev) => ({ ...prev, ...err.errors }));
      }
      const message = err.message || 'Unable to submit message. Please try again.';
      setSubmitError(message);
      toast.error(message, {
        style: {
          background: '#0B0F17',
          color: '#F7F6F2',
          border: '1px solid #B91C1C',
          fontSize: '13px',
        },
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="border-b border-[#E5E3DC] bg-white text-[#0B0F17]">
      <PageHero
        image={contactHeroImg}
        imageAlt="Proposed War Memorial Museum courtyard master plan, Lucknow"
        projectCredit="War Memorial Museum Campus · Lucknow"
        breadcrumb="Contact Us"
        eyebrow="Consultation & Inquiries"
        title="Every great space start with"
        accentTitle="a conversation."
        description="Whether commissioning a residence, hospitality retreat, commercial hub, or civic master plan, connect with our studio team."
      />

      {/* Minimal Split Contact Section aligned with Navbar */}
      <section className="mx-auto max-w-[1380px] px-5 py-16 md:px-10 md:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Centered Minimal Say Hello & Contact Info */}
          <RevealBlock className="flex flex-col items-center justify-center pt-2 text-center lg:col-span-5">
            <h1 className="font-display text-3xl font-normal tracking-[0.04em] text-[#0B0F17] uppercase md:text-[38px]">
              Say Hello
            </h1>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-[#5A606D] md:text-[15px]">
              We love to meet people and talk about possibilities
            </p>

            <h2 className="mt-9 font-display text-2xl font-medium tracking-[-0.02em] text-[#0B0F17] md:text-[28px]">
              Contact Info
            </h2>

            <div className="mt-5 flex flex-col items-center space-y-2.5 text-sm leading-relaxed text-[#2E3440] md:text-[15px]">
              <a
                href={`tel:${STUDIO_INFO.phone.replace(/\s+/g, '')}`}
                className="transition-colors hover:text-[#8E6234]"
              >
                {STUDIO_INFO.phone}
              </a>
              <a
                href="tel:+919628460460"
                className="transition-colors hover:text-[#8E6234]"
              >
                +91 96284 60460
              </a>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="pt-1 transition-colors hover:text-[#8E6234]"
              >
                {STUDIO_INFO.email}
              </a>
              <a
                href={STUDIO_INFO.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="max-w-xs text-center text-[#5A606D] transition-colors hover:text-[#8E6234]"
              >
                2/75A, Vibhuti Khand, Gomti Nagar
                <br />
                Lucknow 226016
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center justify-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1C2026] text-white transition-colors hover:bg-[#B4834E]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1C2026] text-white transition-colors hover:bg-[#B4834E]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1C2026] text-white transition-colors hover:bg-[#B4834E]"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                </svg>
              </a>
            </div>
          </RevealBlock>

          {/* Right Column: Minimal Gray Borderless Form */}
          <RevealBlock delay={0.06} className="lg:col-span-7">
            {submitted ? (
              <div className="flex flex-col items-center justify-center border border-[#E5E3DC] bg-[#F8F8F6] px-6 py-16 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0B0F17] text-white">
                  <Check className="h-5 w-5" />
                </div>
                <p className="mt-5 font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
                  Message Sent
                </p>
                <h2 className="mt-2 font-display text-2xl font-medium text-[#0B0F17] md:text-3xl">
                  Thank you for reaching out.
                </h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5A606D]">
                  Our architectural team will connect with you shortly to discuss your project.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 cursor-pointer bg-[#0B0F17] px-8 py-3.5 font-mono text-[11px] tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#B4834E]"
                >
                  Send Another Mail
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={handleNameChange}
                    maxLength={60}
                    placeholder="YOUR NAME"
                    aria-label="Your Name"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full bg-[#F0F0EE] px-5 py-4 text-sm text-[#0B0F17] outline-none transition-colors placeholder:font-mono placeholder:text-[11px] placeholder:tracking-[0.18em] placeholder:text-[#7A808B] focus:bg-[#E8E8E5] ${
                      errors.name ? 'ring-1 ring-[#B91C1C]' : ''
                    }`}
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-[#B91C1C]">{errors.name}</p>}
                </div>

                <div>
                  <input
                    type="tel"
                    inputMode="numeric"
                    required
                    value={form.phone}
                    onChange={handlePhoneChange}
                    maxLength={10}
                    placeholder="YOUR PHONE NO"
                    aria-label="Your Phone Number"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full bg-[#F0F0EE] px-5 py-4 text-sm text-[#0B0F17] outline-none transition-colors placeholder:font-mono placeholder:text-[11px] placeholder:tracking-[0.18em] placeholder:text-[#7A808B] focus:bg-[#E8E8E5] ${
                      errors.phone ? 'ring-1 ring-[#B91C1C]' : ''
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-[#B91C1C]">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={handleEmailChange}
                    maxLength={80}
                    placeholder="YOUR EMAIL"
                    aria-label="Your Email"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full bg-[#F0F0EE] px-5 py-4 text-sm text-[#0B0F17] outline-none transition-colors placeholder:font-mono placeholder:text-[11px] placeholder:tracking-[0.18em] placeholder:text-[#7A808B] focus:bg-[#E8E8E5] ${
                      errors.email ? 'ring-1 ring-[#B91C1C]' : ''
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#B91C1C]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <textarea
                    rows="5"
                    value={form.message}
                    onChange={handleMessageChange}
                    maxLength={500}
                    placeholder="YOUR MESSAGE"
                    aria-label="Your Message"
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full resize-y bg-[#F0F0EE] px-5 py-4 text-sm text-[#0B0F17] outline-none transition-colors placeholder:font-mono placeholder:text-[11px] placeholder:tracking-[0.18em] placeholder:text-[#7A808B] focus:bg-[#E8E8E5] ${
                      errors.message ? 'ring-1 ring-[#B91C1C]' : ''
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#B91C1C]">{errors.message}</p>
                  )}
                </div>

                {submitError && (
                  <div className="border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 text-xs text-[#B91C1C]">
                    {submitError}
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex cursor-pointer items-center justify-center bg-[#0B0F17] px-9 py-4 font-mono text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#B4834E] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? 'Sending...' : 'Send Mail'}
                  </button>
                </div>
              </form>
            )}
          </RevealBlock>
        </div>
      </section>

      {/* 3-Column Vertical Sliding Client Logos below Contact Form */}
      <TrustedClientsVertical />

      {/* Bottom Embedded Studio Location Map aligned with Navbar */}
      <section className="mx-auto max-w-[1380px] px-5 pt-14 pb-16 md:px-10 md:pt-16 md:pb-24">
        <div className="overflow-hidden border border-[#E5E3DC] bg-[#F7F6F2]">
          <iframe
            title="Abhikarm The Architect Studio Location Map"
            src={MAP_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[300px] w-full border-0 md:h-[380px]"
            allowFullScreen
          />
        </div>
      </section>
    </main>
  );
}
