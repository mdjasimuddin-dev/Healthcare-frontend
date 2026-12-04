// import { RegisterForm } from '@/components/form/register-form';
import { RegisterForm } from '@/components/form/register-form';
import { ShieldCheck, CheckCircle2, HeartPulse, Lock } from 'lucide-react';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="min-h-svh w-full bg-slate-50/50 flex items-center justify-center p-4 md:p-8 lg:p-12">
      {/* Main Card Container */}
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
        {/* Left Side: Branding & Patient Benefits (5 Columns on Desktop) */}
        <div className="relative hidden lg:flex lg:col-span-5 flex-col justify-between bg-teal-900 p-10 text-white overflow-hidden">
          {/* Subtle Background Image with Overlay */}
          <img
            src="/register.jpg" // public ফোল্ডারে ছবি না থাকলে /login.jpg ব্যবহার করতে পারেন
            alt="Healthcare Care Team"
            className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-teal-900/90 via-teal-900/95 to-teal-950" />

          {/* Top Logo */}
          <div className="relative z-10">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 border border-teal-400/30 text-teal-300 backdrop-blur-sm">
                <HeartPulse className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Medi<span className="text-teal-400">Care</span>
              </span>
            </Link>
          </div>

          {/* Middle Value Propositions */}
          <div className="relative z-10 space-y-6 my-auto">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-teal-300 bg-teal-800/60 border border-teal-700/50 px-3 py-1 rounded-full mb-3">
                Patient Portal
              </span>
              <h2 className="text-2xl font-bold leading-snug text-white">
                Your complete health journey, in one secure place.
              </h2>
            </div>

            <ul className="space-y-4 text-sm text-teal-100/90">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-teal-400 shrink-0 mt-0.5" />
                <span>
                  Book in-person or video consultations with verified specialists instantly.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-teal-400 shrink-0 mt-0.5" />
                <span>Access digital prescriptions, lab reports, and medical history 24/7.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-teal-400 shrink-0 mt-0.5" />
                <span>Receive automated medication reminders and follow-up alerts.</span>
              </li>
            </ul>
          </div>

          {/* Bottom Security Note */}
          <div className="relative z-10 pt-6 border-t border-teal-800/80">
            <div className="flex items-center gap-2.5 text-xs text-teal-200/80">
              <Lock className="h-4 w-4 text-teal-400 shrink-0" />
              <span>Your health records are protected with end-to-end encryption.</span>
            </div>
          </div>
        </div>

        {/* Right Side: Registration Form (7 Columns on Desktop) */}
        <div className="lg:col-span-7 flex flex-col justify-between p-8 sm:p-12">
          {/* Mobile Logo (Visible only on smaller screens) */}
          <div className="lg:hidden mb-6">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">
                <HeartPulse className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900">
                Medi<span className="text-teal-600">Care</span>
              </span>
            </Link>
          </div>

          {/* Form Header */}
          <div className="mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Create your account
            </h1>
            <p className="text-sm text-slate-500 mt-1.5">
              Join MediCare to manage appointments and connect with doctors.
            </p>
          </div>

          {/* Your RegisterForm Component */}
          <div className="my-2">
            <RegisterForm />
          </div>

          {/* Already have an account & Compliance Footer */}
          <div className="mt-8 pt-6 border-t border-slate-100 space-y-4">
            <p className="text-sm text-center text-slate-600">
              Already have a patient account?{' '}
              <Link
                href="/login"
                className="font-semibold text-teal-600 hover:text-teal-700 hover:underline transition-colors"
              >
                Sign in here
              </Link>
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 pt-2">
              <div className="flex items-center gap-1.5 text-teal-700 font-medium bg-teal-50 px-3 py-1 rounded-full">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span>HIPAA & GDPR Compliant</span>
              </div>
              <p className="text-center sm:text-right">
                By registering, you agree to our{' '}
                <Link href="/terms" className="underline hover:text-slate-600">
                  Terms
                </Link>{' '}
                &{' '}
                <Link href="/privacy" className="underline hover:text-slate-600">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
