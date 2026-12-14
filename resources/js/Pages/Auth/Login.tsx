import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { ScrambleText } from '@/Components/ui/scramble-text';
import { useSiteConfig } from '@/data/siteConfig';

export default function Login({
  status,
  canResetPassword,
}: {
  status?: string;
  canResetPassword: boolean;
}) {
  const { config } = useSiteConfig();
  const siteName = config.identity.fullName || 'Andera Singgih';

  const { data, setData, post, processing, errors, reset } = useForm({
    email: '',
    password: '',
    remember: true as boolean,
  });

  const submit: FormEventHandler = (e) => {
    e.preventDefault();
    post(route('login'), {
      onFinish: () => reset('password'),
    });
  };

  return (
    <>
      <Head title={`Owner Login — ${siteName}`} />

      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans selection:bg-white selection:text-black flex flex-col">
        <MinimalNavbar />

        <main className="mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-3.5 sm:px-8 lg:px-12 py-12">
          <div className="w-full max-w-md rounded-2xl border border-white/[0.08] bg-[#050505] p-6 sm:p-8">
            <div className="mb-8">
              <p className="font-sans text-xs text-white/40 mb-2">
                <ScrambleText text="Restricted Session" revealDuration={700} trigger="mount" />
              </p>
              <h1 className="font-sans text-2xl sm:text-3xl font-normal tracking-tight text-white">
                Owner <span className="font-script text-3xl sm:text-4xl text-white/85 lowercase">access</span>
              </h1>
              <p className="mt-2 font-sans text-xs text-white/45 leading-relaxed text-justify">
                Sign in to manage portfolio settings, case studies, and publish indexed threads.
              </p>
            </div>

            {status && (
              <div className="mb-5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-sans text-xs text-white/85">
                {status}
              </div>
            )}

            <form onSubmit={submit} className="space-y-5">
              <div>
                <label htmlFor="email" className="block font-sans text-xs text-white/60 mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={data.email}
                  autoComplete="username"
                  autoFocus
                  onChange={(e) => setData('email', e.target.value)}
                  className="w-full rounded-lg border border-white/[0.12] bg-black px-3.5 py-2.5 font-sans text-sm text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none focus:ring-0"
                  placeholder="owner@domain.com"
                />
                {errors.email && (
                  <p className="mt-1.5 font-sans text-xs text-red-400">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="password" className="block font-sans text-xs text-white/60 mb-1.5">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  value={data.password}
                  autoComplete="current-password"
                  onChange={(e) => setData('password', e.target.value)}
                  className="w-full rounded-lg border border-white/[0.12] bg-black px-3.5 py-2.5 font-sans text-sm text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none focus:ring-0"
                  placeholder="••••••••"
                />
                {errors.password && (
                  <p className="mt-1.5 font-sans text-xs text-red-400">{errors.password}</p>
                )}
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={data.remember}
                    onChange={(e) => setData('remember', e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-white/25 bg-black text-white focus:ring-0 focus:ring-offset-0"
                  />
                  <span className="font-sans text-xs text-white/55">
                    Keep me signed in
                  </span>
                </label>

                {canResetPassword && (
                  <Link
                    href={route('password.request')}
                    className="font-sans text-xs text-white/45 hover:text-white transition-colors"
                  >
                    Reset password
                  </Link>
                )}
              </div>

              <button
                type="submit"
                disabled={processing}
                className="w-full h-11 rounded-full bg-white font-sans text-xs font-semibold text-black transition-opacity hover:opacity-90 disabled:opacity-40 cursor-pointer"
              >
                {processing ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          </div>
        </main>
      </div>
    </>
  );
}
