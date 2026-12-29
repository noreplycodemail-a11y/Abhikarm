import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import logoDark from '../assets/logo-dark.png';
import logoLight from '../assets/logo-light.png';
import { adminToast, showErrorAlert, showTimedSuccessAlert } from '../utils/alerts';
import { isAuthenticated, loginAdmin } from '../utils/auth';

const STUDIO_PILLARS = [
  'ARCHITECTURE',
  'INTERIORS',
  'VASTU & CLIMATE',
  'URBAN PLANNING',
];

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated()) {
    return <Navigate to="/dashboard" replace />;
  }

  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      adminToast.error('Please enter both email address and password.');
      return;
    }

    setSubmitting(true);
    const result = await loginAdmin({ email, password, remember });
    setSubmitting(false);

    if (!result.ok) {
      adminToast.error('Authentication failed.');
      await showErrorAlert('Invalid Credentials', result.message);
      return;
    }

    adminToast.success('Signed in to Abhikarm Admin Portal.');
    await showTimedSuccessAlert(
      'Welcome Back, Admin',
      'Signed in successfully to ABHIKARM — The Architect Studio.',
      1300
    );
    navigate(from, { replace: true });
  };

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      {/* Left Branded Panel (Inspired by reference screenshot) */}
      <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B0F17] via-[#1A1512] to-[#4A2E14] p-12 text-white lg:flex xl:p-16">
        {/* Architectural Grid Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '96px 96px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -bottom-28 h-[420px] w-[420px] rounded-full bg-[#B4834E]/20 blur-[110px]"
        />

        {/* Top Studio Mark */}
        <div className="relative z-10 flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-2 shadow-md">
            <img src={logoDark} alt="Abhikarm Logo" className="h-full w-full object-contain" />
          </div>
          <div>
            <p className="text-lg font-semibold tracking-[0.14em] text-white uppercase">
              ABHIKARM
            </p>
            <p className="text-[11px] tracking-[0.2em] text-[#E6C59C] uppercase">
              The Architect Studio
            </p>
          </div>
        </div>

        {/* Center Editorial Copy */}
        <div className="relative z-10 my-auto max-w-lg py-10">
          <p className="text-[11px] font-medium tracking-[0.26em] text-[#E6C59C] uppercase">
            Lucknow · NCR Architectural Practice
          </p>

          <h1 className="mt-5 text-5xl font-semibold leading-[1.06] tracking-[-0.02em] text-white xl:text-6xl">
            Welcome Back,
            <span className="block text-[#E6C59C]">Admin</span>
          </h1>

          <p className="mt-5 text-sm leading-relaxed text-white/75 md:text-base">
            Manage architectural commissions, gallery plates, studio journals, institutional clients, and consultation inquiries from one place.
          </p>

          <div className="my-7 h-px w-14 bg-[#B4834E]" />

          <ul className="space-y-2.5 text-xs tracking-[0.22em] text-white/70 uppercase">
            {STUDIO_PILLARS.map((pillar) => (
              <li key={pillar}>{pillar}</li>
            ))}
          </ul>
        </div>

        {/* Footer Credit */}
        <p className="relative z-10 text-[11px] tracking-[0.22em] text-white/55 uppercase">
          Abhikarm Architects · Since 1998
        </p>
      </section>

      {/* Right Login Card Panel */}
      <section className="relative flex items-center justify-center overflow-hidden bg-[#F7F6F2] px-5 py-10 sm:px-8">
        {/* Subtle decorative background rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full border-[22px] border-[#ECE7DC]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full border-[22px] border-[#ECE7DC]"
        />

        <div className="relative z-10 w-full max-w-[440px] rounded-2xl border border-[#E2DFD7] bg-white p-7 shadow-[0_24px_60px_-24px_rgba(11,15,23,0.18)] sm:p-10">
          {/* Logo Icon */}
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-[#E2DFD7] bg-[#FAF8F4] p-2.5 shadow-xs">
            <img src={logoDark} alt="Abhikarm" className="h-full w-full object-contain" />
          </div>
          <div className="mx-auto mt-3.5 h-[2px] w-10 bg-[#B4834E]" />

          <div className="mt-4 text-center">
            <h2 className="text-3xl font-semibold tracking-[-0.01em] text-[#0B0F17]">
              Admin Portal
            </h2>
            <p className="mt-1.5 text-sm text-[#5A606D]">
              Sign in to manage the Abhikarm studio website.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-semibold text-[#0B0F17]"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8C919B]" />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-[#D8D3C8] bg-[#FAF9F6] py-2.5 pr-4 pl-10 text-sm text-[#0B0F17] outline-none transition-colors placeholder:text-[#8C919B] focus:border-[#B4834E] focus:bg-white"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold text-[#0B0F17]"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8C919B]" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-[#D8D3C8] bg-[#FAF9F6] py-2.5 pr-11 pl-10 text-sm text-[#0B0F17] outline-none transition-colors placeholder:text-[#8C919B] focus:border-[#B4834E] focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-[#6A707A] hover:text-[#0B0F17]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center justify-between pt-1">
              <label className="inline-flex items-center gap-2 text-xs text-[#5A606D] select-none cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-[#D8D3C8] accent-[#B4834E]"
                />
                <span>Remember me</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B0F17] px-5 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#B4834E] disabled:opacity-60"
            >
              <span>{submitting ? 'Signing In...' : 'Sign In to Dashboard'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-[11px] text-[#8C919B]">
            &copy; {new Date().getFullYear()} ABHIKARM — The Architect Studio
          </p>
        </div>

        {/* Hidden preload of light logo for sidebar transition */}
        <img src={logoLight} alt="" className="hidden" aria-hidden="true" />
      </section>
    </div>
  );
}
