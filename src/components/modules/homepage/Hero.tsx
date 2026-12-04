'use client';

import Link from 'next/link';
import { ArrowRight, Play, Sparkles, CheckCircle2 } from 'lucide-react';

export interface HeroAction {
  label: string;
  href: string;
}

export interface HeroProps {
  badgeText?: string;
  titlePrefix?: string;
  highlightedTitle?: string;
  description?: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  trustFeatures?: string[];
  onWatchDemoClick?: () => void;
}

export default function HeroSection({
  badgeText = 'Version 2.0 is now live',
  titlePrefix = 'Build faster with',
  highlightedTitle = 'modern Next.js tools',
  description = 'Launch production-ready applications in minutes instead of weeks. Clean architecture, type-safe components, and seamless performance out of the box.',
  primaryAction = { label: 'Get Started Free', href: '/signup' },
  secondaryAction = { label: 'Watch Demo', href: '#demo' },
  trustFeatures = ['No credit card required', '14-day free trial', 'Cancel anytime'],
  onWatchDemoClick,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white py-20 lg:py-32">
      {/* Background Subtle Gradient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Announcement Badge */}
            {badgeText && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>{badgeText}</span>
              </div>
            )}

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] mb-6">
              {titlePrefix}{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                {highlightedTitle}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              {description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                href={primaryAction.href}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all shadow-lg shadow-indigo-600/25"
              >
                {primaryAction.label}
                <ArrowRight className="w-4 h-4" />
              </Link>

              {onWatchDemoClick ? (
                <button
                  type="button"
                  onClick={onWatchDemoClick}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {secondaryAction.label}
                </button>
              ) : (
                <Link
                  href={secondaryAction.href}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold transition-all"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {secondaryAction.label}
                </Link>
              )}
            </div>

            {/* Social Proof / Trust Line */}
            {trustFeatures.length > 0 && (
              <div className="mt-10 pt-8 border-t border-slate-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-slate-400">
                {trustFeatures.map((feature, index) => (
                  <span key={index} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                    {feature}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Right Visual / Mockup Column */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-slate-900/90 border border-slate-800 p-4 shadow-2xl">
              {/* Top Window Controls */}
              <div className="flex items-center gap-2 pb-4 mb-4 border-b border-slate-800">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-xs text-slate-500 font-mono">dashboard.tsx</span>
              </div>

              {/* Placeholder UI Content */}
              <div className="space-y-4">
                <div className="h-32 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/10 border border-indigo-500/20 p-4 flex flex-col justify-between">
                  <span className="text-xs font-medium text-indigo-300">Active Revenue</span>
                  <div>
                    <div className="text-2xl font-bold text-white">$48,290.00</div>
                    <div className="text-xs text-emerald-400 mt-1">+18.2% from last month</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-800">
                    <div className="text-xs text-slate-400">Total Users</div>
                    <div className="text-lg font-bold text-white mt-1">12,480</div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-800">
                    <div className="text-xs text-slate-400">Uptime</div>
                    <div className="text-lg font-bold text-emerald-400 mt-1">99.99%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
