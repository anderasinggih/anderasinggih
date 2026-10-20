import { Head } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useState } from 'react';
import { Mail, Copy, Check, ArrowUpRight } from 'lucide-react';
import { BeamsBackground } from '@/Components/ui/beams-background';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { MacOsDock, DockApp, DockTile } from '@/Components/ui/mac-os-dock';

function GithubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export default function Contact({ auth }: PageProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("anderasinggih@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const dockItems: DockApp[] = [
    {
      id: "home",
      label: "Home",
      href: "/",
      icon: (
        <DockTile>
          <span className="font-mono text-xs font-bold text-white">AS</span>
        </DockTile>
      ),
    },
    {
      id: "contact",
      label: "Contact",
      href: "/contact",
      icon: (
        <DockTile>
          <Mail className="h-5 w-5 text-amber-400" />
        </DockTile>
      ),
    },
  ];

  return (
    <>
      <Head title="Contact — Anderas Singgih" />
      <BeamsBackground intensity="subtle">
        <div className="min-h-screen text-[#f4f4f7] font-sans pb-36">
          <MinimalNavbar />

          <main className="mx-auto max-w-5xl px-6 pt-12 pb-16">
            <div className="max-w-2xl mx-auto text-center pt-8">
              <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                [ DISPATCH // INQUIRIES ]
              </span>
              <h1 className="mt-3 font-sans text-3xl sm:text-5xl font-normal tracking-tight text-white">
                Get in <span className="font-script text-3xl sm:text-5xl text-white/80 lowercase">touch</span> with <span className="font-luxury italic font-medium">anderas</span>
              </h1>
              <p className="mt-4 text-sm text-white/60 font-light leading-relaxed">
                Whether you have an upcoming project, architecture questions, or would like to explore collaborations, my inbox is open.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-8 font-sans text-xs font-semibold uppercase tracking-wider text-black shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span>Email Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-black/70" />
                      <span>anderasinggih@gmail.com</span>
                    </>
                  )}
                </button>

                <a
                  href="https://github.com/anderasinggih"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-6 font-sans text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-white/30 hover:bg-white/[0.08]"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>GitHub Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/50" />
                </a>
              </div>
            </div>
          </main>

          <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
            <MacOsDock items={dockItems} activeIds={["contact"]} />
          </div>
        </div>
      </BeamsBackground>
    </>
  );
}
