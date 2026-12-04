'use client';

import Link from 'next/link';
import { useForm } from '@tanstack/react-form';
import { loginSchema } from '@/validation/auth.validation';
import { Input } from '../ui/input';
import { Field, FieldError, FieldLabel, FieldSeparator } from '../ui/field';
import { Button } from '../ui/button';
import { useState } from 'react';
import { Eye, EyeClosed, Lock, Mail, ArrowRight } from 'lucide-react';
import { useLogin } from '@/hooks/auth.hook';
import { useRouter } from 'next/navigation';
import { toast } from '../ui/toast';
import { Spinner } from '../ui/spinner';

import GoogleLoginComponent from '../modules/google-login/google-login';

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const { mutate: login, isPending: loginPending } = useLogin();

  const form = useForm({
    defaultValues: {
      email: 'testeradmin@email.com',
      password: 'Tester&Admin@1234',
    },
    validators: {
      onSubmit: loginSchema,
    },
    onSubmit: async ({ value }) => {
      const loginData = {
        email: value.email,
        password: value.password,
      };

      login(loginData, {
        onSuccess: () => {
          router.push('/');
          toast.add({
            title: 'Login Successful',
            description: 'You have successfully logged in.',
            type: 'success',
          });
        },
        onError: (error) => {
          toast.add({
            title: 'Login Failed',
            description: error.message || 'An error occurred during login.',
            type: 'error',
          });
        },
      });
    },
  });

  const isSubmitting = loginPending

  return (
    <div className="w-full space-y-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        className="space-y-5"
      >
        {/* Email Field */}
        <form.Field name="email">
          {(field) => {
            const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={isInvalid} className="space-y-2">
                <FieldLabel htmlFor={field.name} className="text-sm font-medium text-slate-700">
                  Email Address
                </FieldLabel>

                <div className="relative group">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-teal-600 transition-colors" />
                  <Input
                    type="email"
                    id={field.name}
                    name={field.name}
                    autoComplete="email"
                    placeholder="name@hospital.com"
                    disabled={isSubmitting}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    className="h-11 pl-10 pr-4 rounded-xl border-slate-200 bg-slate-50/50 text-slate-900 placeholder:text-slate-400 focus-visible:bg-white focus-visible:border-teal-600 focus-visible:ring-4 focus-visible:ring-teal-600/10 transition-all"
                  />
                </div>

                {isInvalid && (
                  <FieldError
                    errors={field.state.meta.errors}
                    className="text-xs font-medium text-rose-600"
                  />
                )}
              </Field>
            );
          }}
        </form.Field>

        {/* Password Field */}
        <form.Field name="password">
          {(field) => {
            const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={isInvalid} className="space-y-2">
                <div className="flex items-center justify-between">
                  <FieldLabel htmlFor={field.name} className="text-sm font-medium text-slate-700">
                    Password
                  </FieldLabel>
                  <Link
                    href="/forgot-password"
                    className="text-xs font-medium text-teal-700 hover:text-teal-800 hover:underline transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative group">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-teal-600 transition-colors" />
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    id={field.name}
                    autoComplete="current-password"
                    placeholder="••••••••••••"
                    disabled={isSubmitting}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    className="h-11 pl-10 pr-11 rounded-xl border-slate-200 bg-slate-50/50 text-slate-900 placeholder:text-slate-400 focus-visible:bg-white focus-visible:border-teal-600 focus-visible:ring-4 focus-visible:ring-teal-600/10 transition-all"
                  />

                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                    {showPassword ? <EyeClosed className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>

                {isInvalid && (
                  <FieldError
                    errors={field.state.meta.errors}
                    className="text-xs font-medium text-rose-600"
                  />
                )}
              </Field>
            );
          }}
        </form.Field>

        {/* Submit Button */}
        <Button
          disabled={isSubmitting}
          type="submit"
          className="w-full h-11 rounded-xl bg-[#0E3B43] hover:bg-[#134e58] text-white font-semibold shadow-md shadow-[#0E3B43]/15 hover:shadow-lg hover:shadow-[#0E3B43]/20 active:scale-[0.99] transition-all cursor-pointer"
        >
          {loginPending ? (
            <span className="flex items-center justify-center gap-2">
              <Spinner /> Signing in...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              Sign In <ArrowRight className="size-4" />
            </span>
          )}
        </Button>
      </form>

      {/* Divider */}
      <div className="relative py-1">
        <FieldSeparator className="or-separator text-xs font-medium uppercase tracking-wider text-slate-400">
          Or continue with
        </FieldSeparator>
      </div>

      {/* Centered Google Login Button */}
      <div className="flex justify-center">
        <div className={isSubmitting ? 'pointer-events-none opacity-60' : ''}>
          <GoogleLoginComponent />
        </div>
      </div>

      {/* Sign Up Prompt */}
      <p className="text-center text-sm text-slate-500 pt-2">
        Don&apos;t have an account?{' '}
        <Link
          href="/register"
          className="font-semibold text-[#0E3B43] hover:text-teal-700 hover:underline transition-colors"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
