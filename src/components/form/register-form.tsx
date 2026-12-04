'use client';

import { useForm } from '@tanstack/react-form';
import { registerSchema } from '@/validation/auth.validation';
import { Input } from '../ui/input';
import { Field, FieldError, FieldLabel, FieldSeparator } from '../ui/field';
import { Button } from '../ui/button';
import { useState } from 'react';
import { Eye, EyeClosed, Lock, Mail, User, Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { usePatientRegister } from '@/hooks/auth.hook';
import { useRouter } from 'next/navigation';
import { toast } from '../ui/toast';
import { Spinner } from '../ui/spinner';
import GoogleLoginComponent from '../modules/google-login/google-login';

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();

  const { mutate: register, isPending: registerPending } = usePatientRegister();

  const form = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      patient: {
        contactNumber: '',
      },
    },
    validators: {
      onSubmit: registerSchema,
    },
    onSubmit: async ({ value }) => {
      const registerData = {
        name: value.name,
        email: value.email,
        password: value.password,
        patient: {
          contactNumber: value.patient.contactNumber,
        },
      };

      console.log('Register Data:', registerData);

      register(registerData, {
        onSuccess: () => {
          router.push('/login');
          toast.add({
            title: 'Account Created',
            description: 'Your patient account has been created successfully. Please sign in.',
            type: 'success',
          });
        },
        onError: (error: any) => {
          toast.add({
            title: 'Registration Failed',
            description: error.message || 'Could not create your account. Please try again.',
            type: 'error',
          });
        },
      });
    },
  });

  const isSubmitting = registerPending;

  return (
    <div className="w-full space-y-5">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        className="space-y-4"
      >
        {/* Full Name Field */}
        <form.Field name="name">
          {(field) => {
            const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={isInvalid} className="space-y-1.5">
                <FieldLabel htmlFor={field.name} className="text-sm font-medium text-slate-700">
                  Full Name
                </FieldLabel>

                <div className="relative group">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                  <Input
                    type="text"
                    id={field.name}
                    name={field.name}
                    autoComplete="name"
                    placeholder="Dr. Sarah Jenkins / John Doe"
                    disabled={isSubmitting}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    className="h-11 pl-10 pr-4 rounded-xl border-slate-200 bg-slate-50/50 text-slate-900 placeholder:text-slate-400 focus-visible:bg-white focus-visible:border-blue-600 focus-visible:ring-4 focus-visible:ring-blue-600/10 transition-all"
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

        {/* Email & Phone Grid (2 Columns on Desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Email Field */}
          <form.Field name="email">
            {(field) => {
              const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid} className="space-y-1.5">
                  <FieldLabel htmlFor={field.name} className="text-sm font-medium text-slate-700">
                    Email Address
                  </FieldLabel>

                  <div className="relative group">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                    <Input
                      type="email"
                      id={field.name}
                      name={field.name}
                      autoComplete="email"
                      placeholder="you@example.com"
                      disabled={isSubmitting}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className="h-11 pl-10 pr-4 rounded-xl border-slate-200 bg-slate-50/50 text-slate-900 placeholder:text-slate-400 focus-visible:bg-white focus-visible:border-blue-600 focus-visible:ring-4 focus-visible:ring-blue-600/10 transition-all"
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

          {/* Phone Field */}
          <form.Field name="patient.contactNumber">
            {(field) => {
              const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid} className="space-y-1.5">
                  <FieldLabel htmlFor={field.name} className="text-sm font-medium text-slate-700">
                    Phone Number
                  </FieldLabel>

                  <div className="relative group">
                    <Phone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                    <Input
                      type="tel"
                      id={field.name}
                      name={field.name}
                      autoComplete="tel"
                      placeholder="+880 1XXX-XXXXXX"
                      disabled={isSubmitting}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className="h-11 pl-10 pr-4 rounded-xl border-slate-200 bg-slate-50/50 text-slate-900 placeholder:text-slate-400 focus-visible:bg-white focus-visible:border-blue-600 focus-visible:ring-4 focus-visible:ring-blue-600/10 transition-all"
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
        </div>

        {/* Password & Confirm Password Grid (2 Columns on Desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Password Field */}
          <form.Field name="password">
            {(field) => {
              const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid} className="space-y-1.5">
                  <FieldLabel htmlFor={field.name} className="text-sm font-medium text-slate-700">
                    Password
                  </FieldLabel>

                  <div className="relative group">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      id={field.name}
                      autoComplete="new-password"
                      placeholder="Min. 8 characters"
                      disabled={isSubmitting}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className="h-11 pl-10 pr-11 rounded-xl border-slate-200 bg-slate-50/50 text-slate-900 placeholder:text-slate-400 focus-visible:bg-white focus-visible:border-blue-600 focus-visible:ring-4 focus-visible:ring-blue-600/10 transition-all"
                    />

                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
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

          {/* Confirm Password Field */}
          <form.Field name="confirmPassword">
            {(field) => {
              const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid} className="space-y-1.5">
                  <FieldLabel htmlFor={field.name} className="text-sm font-medium text-slate-700">
                    Confirm Password
                  </FieldLabel>

                  <div className="relative group">
                    <ShieldCheck className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                    <Input
                      type={showConfirmPassword ? 'text' : 'password'}
                      id={field.name}
                      autoComplete="new-password"
                      placeholder="Re-enter password"
                      disabled={isSubmitting}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className="h-11 pl-10 pr-11 rounded-xl border-slate-200 bg-slate-50/50 text-slate-900 placeholder:text-slate-400 focus-visible:bg-white focus-visible:border-blue-600 focus-visible:ring-4 focus-visible:ring-blue-600/10 transition-all"
                    />

                    <button
                      type="button"
                      aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    >
                      {showConfirmPassword ? (
                        <EyeClosed className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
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
        </div>

        {/* Submit Button */}
        <div className="pt-1">
          <Button
            disabled={isSubmitting}
            type="submit"
            className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md shadow-blue-600/20 hover:shadow-lg hover:shadow-blue-600/25 active:scale-[0.99] transition-all cursor-pointer"
          >
            {registerPending ? (
              <span className="flex items-center justify-center gap-2">
                <Spinner /> Creating Account...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                Create Account <ArrowRight className="size-4" />
              </span>
            )}
          </Button>
        </div>
      </form>

      {/* Divider */}
      <div className="relative py-1">
        <FieldSeparator className="or-separator text-xs font-medium uppercase tracking-wider text-slate-400">
          Or sign up with
        </FieldSeparator>
      </div>

      {/* Centered Google Sign Up Button */}
      <div className="flex justify-center">
        <div className={isSubmitting ? 'pointer-events-none opacity-60' : ''}>
          <GoogleLoginComponent />
        </div>
      </div>
    </div>
  );
}
