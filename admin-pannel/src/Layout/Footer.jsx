export default function Footer() {
  return (
    <footer className="border-t border-[#E2DFD7] bg-white px-4 py-3.5 text-xs text-[#5A606D] md:px-7">
      <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()}{' '}
          <span className="font-semibold text-[#0B0F17]">ABHIKARM — The Architect Studio</span>.
          All rights reserved.
        </p>
        <p className="text-[11px] tracking-[0.06em] text-[#8E6234] uppercase">
          Admin Control Portal · Vibhuti Khand, Lucknow
        </p>
      </div>
    </footer>
  );
}
