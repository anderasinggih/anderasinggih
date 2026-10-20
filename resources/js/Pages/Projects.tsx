import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { ProjectCard } from '@/Components/ui/project-card';
import { ScrambleText } from '@/Components/ui/scramble-text';
import { projectsData } from '@/data/projectsData';

export default function Projects({ auth }: PageProps) {
  return (
    <>
      <Head title="Projects Archive — Anderas Singgih" />
      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans pb-20">
        <MinimalNavbar />

        <main className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12 pt-16 pb-20">
          <div className="mb-14">
            <p className="font-sans text-xs uppercase tracking-widest text-white/40 mb-2">
              <ScrambleText text="Archive" revealDuration={800} trigger="mount" />
            </p>
            <h1 className="font-sans text-3xl sm:text-5xl font-normal tracking-tight text-white">
              <ScrambleText text="Selected" revealDuration={1000} trigger="mount" /> <span className="font-script text-3xl sm:text-5xl text-white/80 lowercase">projects</span> & case studies
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/60 font-light max-w-3xl leading-relaxed text-justify">
              A comprehensive index of production web applications, open-source interfaces, and enterprise backend integrations built with Laravel, React, and TypeScript.
            </p>
          </div>

          <div className="space-y-12">
            {projectsData.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>

          <div className="mt-20 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
            <span>Looking for custom development or architecture consultation?</span>
            <Link
              href="/contact"
              className="text-white hover:underline underline-offset-4"
            >
              Get in touch →
            </Link>
          </div>
        </main>
      </div>
    </>
  );
}
