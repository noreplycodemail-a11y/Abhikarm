import { ArrowUpRight } from 'lucide-react';
import footerCtaBg from '../assets/media/footer-cta-bg.jpg';

export default function ContactCta({ onOpenContact }) {
  return (
    <section
      aria-labelledby="contact-cta-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#0B0F17] text-white"
    >
      <img
        src={footerCtaBg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      
      {/* 
        Darkness Kam Kiya: 
        Pehle left se /75, /40, /20 tha. Ab /40, /15, /0 kar diya hai.
        Isse left side pe text padhne layak dark rahega par image bright dikhegi.
      */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#070A10]/40 via-[#070A10]/15 to-transparent"
      />
      
      {/* 
        Bottom se aane wala black overlay bhi halka kar diya (/75 se /40).
      */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#070A10]/40 via-transparent to-[#070A10]/10"
      />

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-[1380px] flex-col justify-center gap-8 px-5 py-20 md:px-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:py-28">
        <div className="max-w-4xl">
          <div className="mb-6 flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-[#F7CE86] uppercase md:text-xs drop-shadow-md">
            <span className="h-px w-9 bg-[#F7CE86]" />
            A Unique Vision With Unlimited Possibilities
          </div>
          <h2
            id="contact-cta-title"
            className="font-display text-[clamp(3.25rem,8vw,7.5rem)] font-medium leading-[0.95] tracking-[-0.045em] text-white [text-shadow:0_4px_28px_rgba(0,0,0,0.6)]"
          >
            Let’s work
            <span className="block text-[#F0CFA4]">together.</span>
          </h2>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/90 md:text-lg drop-shadow-md">
            Have a place in mind? Let’s shape a thoughtful vision into something lasting.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenContact}
          className="group inline-flex w-fit shrink-0 items-center gap-5 rounded-full border border-[#F0CFA4]/45 bg-[#070A10]/70 p-2 pl-7 text-white shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F0CFA4] hover:bg-[#B4834E] cursor-pointer"
        >
          <span className="font-mono text-xs tracking-[0.16em] uppercase">
            Free Consultation
          </span>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#B4834E] text-white transition-all duration-300 group-hover:bg-white group-hover:text-[#0B0F17]">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </button>
      </div>
    </section>
  );
}
