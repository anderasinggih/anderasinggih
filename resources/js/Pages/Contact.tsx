import { Head } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Mail, Phone } from 'lucide-react';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { Footer } from '@/Components/ui/footer';
import { useSiteConfig } from '@/data/siteConfig';

function GithubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

interface ContactProps extends PageProps {
  identity?: any;
}

export default function Contact({ auth, identity: dbIdentity }: ContactProps) {
  const { config } = useSiteConfig();
  const identity = dbIdentity || config.identity;

  return (
    <>
      <Head title={`Contact ${identity.fullName} — ${identity.roleTitle || 'Software Engineer'}`}>
        <meta
          head-key="description"
          name="description"
          content={`Get in touch with ${identity.fullName} for software engineering, fullstack Laravel & React development, and technical collaborations.${identity.location ? ` Based in ${identity.location}.` : ''}`}
        />
      </Head>
      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans pb-20 selection:bg-white selection:text-black">
        <MinimalNavbar />

        <main className="mx-auto max-w-7xl px-3.5 sm:px-8 lg:px-12 pt-14 pb-20">
          <div className="max-w-3xl mx-auto text-center pt-8">
            <p className="font-sans text-xs text-white/40 mb-2">
              Direct Inquiries
            </p>
            <h1 className="mt-3 font-sans text-3xl sm:text-5xl lg:text-6xl font-normal leading-tight tracking-tight text-white">
              Initiate a <span className="font-script text-4xl sm:text-6xl text-white/85 lowercase">dialogue</span> with {identity.fullName.toLowerCase()}
            </h1>
            <p className="mt-5 text-sm sm:text-base text-white/60 font-light leading-relaxed text-justify">
              Whether you have an upcoming project, architecture questions, or would like to explore collaborations, my inbox and direct lines are open. Currently based in {identity.location}.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {identity.email && (
                <a
                  href={`mailto:${identity.email}`}
                  className="inline-flex h-12 max-w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-5 sm:px-7 font-sans text-xs font-semibold text-black shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <Mail className="h-4 w-4 text-black shrink-0" />
                  <span className="truncate">{identity.email}</span>
                </a>
              )}

              {identity.phone && (
                <a
                  href={`https://wa.me/${identity.phone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 max-w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 sm:px-7 font-sans text-xs font-semibold text-white transition-all duration-200 hover:border-white/40 hover:bg-white/[0.12] active:scale-[0.98] cursor-pointer"
                >
                  <Phone className="h-4 w-4 text-white/80 shrink-0" />
                  <span className="truncate">WhatsApp</span>
                </a>
              )}

              {identity.socials?.github && (
                <a
                  href={identity.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 max-w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 sm:px-6 font-sans text-xs font-semibold text-white/80 transition-colors hover:border-white/30 hover:bg-white/[0.08]"
                >
                  <GithubIcon className="h-4 w-4 shrink-0" />
                  <span className="truncate">GitHub Profile</span>
                </a>
              )}
            </div>
          </div>

          <Footer />
        </main>
      </div>
    </>
  );
}
