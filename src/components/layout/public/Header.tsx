'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '../../ui/button';
import { useGetMe, useLogout } from '@/hooks/auth.hook';
import { toast } from '@/components/ui/toast';
import { useQueryClient } from '@tanstack/react-query';
import { HeartPulse, LogOut, Menu, X, User, LayoutDashboard, ChevronRight } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const routes = [
    { name: 'Home', url: '/' },
    { name: 'About Us', url: '/about' },
    { name: 'Contact', url: '/contact' },
  ];

  const { data, isLoading } = useGetMe();
  const { mutate: logoutUser, isPending: isLoggingOut } = useLogout();
  const queryClient = useQueryClient();

  // ইউজারের ডেটা নেস্টেড (data.data) নাকি সরাসরি (data) তা নিরাপদে হ্যান্ডেল করা
  const user = data?.data || data;

  const handleLogout = () => {
    logoutUser(undefined, {
      onSuccess: () => {
        setMobileMenuOpen(false);
        toast.add({
          title: 'Logout Successful',
          description: 'You have successfully logged out.',
          type: 'success',
        });
        queryClient.removeQueries({ queryKey: ['user'] });
      },
      onError: (error) => {
        toast.add({
          title: 'Logout Failed',
          description: error.message || 'An error occurred during logout.',
          type: 'error',
        });
      },
    });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-blue-100/80 bg-white/85 backdrop-blur-md shadow-xs shadow-blue-950/5 transition-all">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-md shadow-blue-600/25 group-hover:scale-105 group-hover:shadow-blue-600/35 transition-all">
            <HeartPulse className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-slate-900 leading-none">
              Medi<span className="text-blue-600">Care</span>
            </span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-blue-600/80 mt-0.5">
              Health Portal
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1.5 rounded-full bg-slate-100/80 p-1.5 border border-slate-200/60">
          {routes.map((route) => {
            const isActive = pathname === route.url;

            return (
              <Link
                key={route.url}
                href={route.url}
                className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/25'
                    : 'text-slate-600 hover:text-blue-700 hover:bg-white/80'
                }`}
              >
                {route.name}
              </Link>
            );
          })}
        </nav>

        {/* Right: Auth Actions (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          {/* Loading Skeleton */}
          {isLoading && <div className="h-10 w-28 animate-pulse rounded-xl bg-blue-50" />}

          {/* Logged Out State */}
          {!isLoading && !user && (
            <>
              <Button
                variant="ghost"
                render={<Link href="/login">Sign In</Link>}
                nativeButton={false}
                className="h-10 px-4 rounded-xl text-sm font-semibold text-slate-700 hover:text-blue-700 hover:bg-blue-50/80 transition-colors"
              >
                Sign In
              </Button>

              <Button
                render={<Link href="/register">Get Started</Link>}
                nativeButton={false}
                className="h-10 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-md shadow-blue-600/20 hover:shadow-lg hover:shadow-blue-600/25 active:scale-[0.98] transition-all"
              >
                Get Started
              </Button>
            </>
          )}

          {/* Logged In State */}
          {!isLoading && user && (
            <div className="flex items-center gap-3">
              {/* User Info Pill */}
              <Link
                href="/dashboard"
                className="flex items-center gap-2.5 rounded-full border border-blue-100 bg-blue-50/60 py-1.5 pl-2 pr-3.5 hover:bg-blue-100/70 transition-colors"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white text-xs font-bold uppercase">
                  {user?.name ? user.name.charAt(0) : <User className="h-3.5 w-3.5" />}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-semibold text-slate-800 max-w-[110px] truncate leading-tight">
                    {user?.name || 'Patient'}
                  </span>
                  <span className="text-[10px] font-medium text-blue-600 leading-tight">
                    Dashboard
                  </span>
                </div>
              </Link>

              {/* Logout Button */}
              <Button
                variant="outline"
                disabled={isLoggingOut}
                onClick={handleLogout}
                className="h-10 px-4 rounded-xl border-rose-200 bg-rose-50/50 text-rose-600 hover:bg-rose-600 hover:text-white hover:border-rose-600 text-sm font-medium transition-all cursor-pointer"
              >
                <LogOut className="h-4 w-4 mr-1.5" />
                {isLoggingOut ? 'Logging out...' : 'Logout'}
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden">
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl p-2.5 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-blue-100 bg-white/95 backdrop-blur-lg px-4 pt-3 pb-6 space-y-4 shadow-xl">
          <nav className="flex flex-col space-y-1">
            {routes.map((route) => {
              const isActive = pathname === route.url;

              return (
                <Link
                  key={route.url}
                  href={route.url}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 font-semibold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
                  }`}
                >
                  <span>{route.name}</span>
                  <ChevronRight
                    className={`h-4 w-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Mobile Auth Section */}
          <div className="pt-3 border-t border-slate-100">
            {!isLoading && !user && (
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  render={
                    <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                      Sign In
                    </Link>
                  }
                  nativeButton={false}
                  className="w-full h-11 rounded-xl border-blue-200 text-blue-700 hover:bg-blue-50 font-semibold"
                >
                  Sign In
                </Button>
                <Button
                  render={
                    <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                      Get Started
                    </Link>
                  }
                  nativeButton={false}
                  className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                >
                  Get Started
                </Button>
              </div>
            )}

            {!isLoading && user && (
              <div className="space-y-3">
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl bg-blue-50/80 border border-blue-100 p-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white font-bold uppercase">
                      {user?.name ? user.name.charAt(0) : <User className="h-4 w-4" />}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {user?.name || 'Patient Account'}
                      </p>
                      <p className="text-xs text-blue-600 flex items-center gap-1">
                        <LayoutDashboard className="h-3 w-3" /> Go to Dashboard
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-blue-600" />
                </Link>

                <Button
                  variant="destructive"
                  disabled={isLoggingOut}
                  onClick={handleLogout}
                  className="w-full h-11 rounded-xl font-semibold"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  {isLoggingOut ? 'Logging out...' : 'Logout'}
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
