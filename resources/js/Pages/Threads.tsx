import { Head, Link, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { Footer } from '@/Components/ui/footer';
import { ScrambleText } from '@/Components/ui/scramble-text';
import { ThreadCard } from '@/Components/threads/ThreadCard';
import { ThreadComposer } from '@/Components/threads/ThreadComposer';
import { ThreadItem } from '@/types/thread';
import { useSiteConfig } from '@/data/siteConfig';

interface ThreadsPageProps extends PageProps {
  threads: ThreadItem[];
  topics: string[];
  activeTopic: string;
  isOwner: boolean;
}

export default function Threads({ threads, topics, activeTopic, isOwner }: ThreadsPageProps) {
  const { config } = useSiteConfig();
  const authorName = config.identity.fullName || 'Andera Singgih';
  const authorRole = config.identity.roleTitle || '';
  const allTopics = ['All', ...topics];

  const handleTopicChange = (topic: string) => {
    router.get('/threads', topic === 'All' ? {} : { topic }, {
      preserveState: true,
      preserveScroll: true,
    });
  };

  return (
    <>
      <Head title={`Threads & Engineering Notes — ${authorName}`}>
        <meta
          head-key="description"
          name="description"
          content={`Short-form notes, software engineering thoughts, architecture insights, and daily updates by ${authorName}.`}
        />
      </Head>

      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans pb-24 selection:bg-white selection:text-black">
        <MinimalNavbar />

        <main className="mx-auto max-w-3xl px-4 sm:px-8 pt-14 pb-20">
          <div className="mb-10">
            <p className="font-sans text-xs text-white/40 mb-2">
              <ScrambleText text="Public Stream" revealDuration={700} trigger="mount" />
            </p>
            <h1 className="font-sans text-3xl sm:text-5xl font-normal leading-tight tracking-tight text-white">
              Engineering <span className="font-script text-4xl sm:text-6xl text-white/85 lowercase">threads</span> & field notes
            </h1>
            <p className="mt-4 font-sans text-sm sm:text-base text-white/60 font-light leading-relaxed text-justify">
              Concise engineering notes, architecture observations, and build logs published directly by {authorName}. Each thread carries its own permanent link.
            </p>
          </div>

          {isOwner && (
            <div className="mb-10">
              <ThreadComposer />
            </div>
          )}

          {topics.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 py-4 mb-2 border-y border-white/[0.08]">
              {allTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => handleTopicChange(topic)}
                  className={`rounded-full px-3.5 py-1 font-sans text-xs transition-colors cursor-pointer ${
                    activeTopic === topic
                      ? 'bg-white text-black font-medium'
                      : 'bg-white/[0.04] text-white/60 hover:text-white hover:bg-white/[0.08]'
                  }`}
                >
                  {topic === 'All' ? 'All Notes' : topic}
                </button>
              ))}
            </div>
          )}

          {threads.length === 0 ? (
            <div className="rounded-2xl border border-white/[0.08] bg-[#050505] p-12 text-center my-8">
              <p className="font-sans text-sm text-white/50">
                No threads published yet.
              </p>
              {isOwner && (
                <p className="mt-2 font-sans text-xs text-white/35">
                  Use the composer above to publish your first indexed thread.
                </p>
              )}
            </div>
          ) : (
            <section>
              {threads.map((thread) => (
                <ThreadCard
                  key={thread.id}
                  thread={thread}
                  authorName={authorName}
                  authorRole={authorRole}
                  isOwner={isOwner}
                />
              ))}
            </section>
          )}

          <div className="mt-12 flex items-center justify-between border-t border-white/[0.08] pt-6 font-sans text-xs text-white/45">
            <Link href="/projects" className="hover:text-white transition-colors">
              Explore Projects →
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              About {authorName} →
            </Link>
          </div>

          <Footer />
        </main>
      </div>
    </>
  );
}
