import { LoginForm } from '@/components/form/login-form';
import { ShieldCheck, Activity, HeartPulse } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-svh w-full bg-slate-50/50 flex items-center justify-center p-4 md:p-8 lg:p-12">
      {/* Main Card Container */}
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
        {/* Left Side: Form & Branding */}
        <div className="flex flex-col justify-between p-8 sm:p-12">
          {/* Top Brand Logo */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-teal-600/20 group-hover:bg-blue-700 transition-colors">
                <HeartPulse className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                Medi<span className="text-blue-600">Care</span>
              </span>
            </Link>
          </div>

          {/* Center Form Section */}
          <div className="my-8 sm:my-10">
            <div className="mb-6">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Welcome back
              </h1>
              <p className="text-sm text-slate-500 mt-1.5">
                Sign in to access your patient portal, appointments, and medical records.
              </p>
            </div>

            {/* Your Existing LoginForm Component */}
            <LoginForm />
          </div>

          {/* Bottom Security & Compliance Footer */}
          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-1.5 text-blue-700 font-medium bg-blue-50 px-3 py-1.5 rounded-full">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>256-bit Encrypted & HIPAA Compliant</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="hover:text-slate-800 transition-colors">
                Privacy
              </Link>
              <Link href="/help" className="hover:text-slate-800 transition-colors">
                Need Help?
              </Link>
            </div>
          </div>
        </div>

        {/* Right Side: Healthcare Visual & Trust Banner */}
        <div className="relative hidden lg:block bg-blue-900">
          {/* Background Image */}
          <img
            src="/login.jpg"
            alt="Healthcare Professionals"
            className="absolute inset-0 h-full w-full object-cover opacity-85 mix-blend-luminosity"
          />

          {/* Gradient Overlay for Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-900/60 to-transparent" />

          {/* Floating Content over Image */}
          <div className="relative h-full flex flex-col justify-between p-12 text-white">
            {/* Top Status Badge */}
            <div className="self-end">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 text-xs font-medium text-blue-50">
                <Activity className="h-3.5 w-3.5 text-blue-600" />
                <span>24/7 Telehealth & Patient Support</span>
              </div>
            </div>

            {/* Bottom Testimonial / Mission Text */}
            <div className="space-y-4">
              <blockquote className="text-lg font-medium leading-relaxed text-blue-50">
                “Streamlined digital healthcare that puts your privacy, convenience, and well-being
                first.”
              </blockquote>
              <div className="flex items-center gap-3 pt-2">
                <div className="h-1 w-10 rounded-full bg-blue-400" />
                <p className="text-sm font-medium text-blue-200">
                  Trusted by 50,000+ patients & specialists
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
