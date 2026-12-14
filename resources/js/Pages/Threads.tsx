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

        <main className="mx-auto max-w-7xl px-3.5 sm:px-8 lg:px-12 pt-4 sm:pt-8 pb-20">
          <div className="max-w-3xl">
            <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-white/[0.08]">
              <h1 className="font-sans text-xl sm:text-3xl font-normal tracking-tight text-white">
                <ScrambleText text="Threads" revealDuration={600} trigger="mount" />{' '}
                <span className="font-script text-2xl sm:text-4xl text-white/80 lowercase">notes</span>
              </h1>
              <span className="font-sans text-xs text-white/35">
                {threads.length} {threads.length === 1 ? 'post' : 'posts'}
              </span>
            </div>

            {topics.length > 0 && (
              <div className="flex items-center gap-2 py-3 border-b border-white/[0.08] overflow-x-auto scrollbar-none">
                {allTopics.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => handleTopicChange(topic)}
                    className={`shrink-0 rounded-full px-3.5 py-1 font-sans text-xs transition-colors cursor-pointer ${
                      activeTopic === topic
                        ? 'bg-white text-black font-medium'
                        : 'bg-white/[0.04] text-white/60 hover:text-white hover:bg-white/[0.08]'
                    }`}
                  >
                    {topic === 'All' ? 'All' : topic}
                  </button>
                ))}
              </div>
            )}

            {isOwner && (
              <div className="pt-5 pb-2">
                <ThreadComposer />
              </div>
            )}

            {threads.length === 0 ? (
              <div className="rounded-2xl border border-white/[0.08] bg-[#050505] p-10 text-center my-6">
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

            <div className="mt-10 flex items-center justify-between border-t border-white/[0.08] pt-6 font-sans text-xs text-white/45">
              <Link href="/projects" className="hover:text-white transition-colors">
                Explore Projects →
              </Link>
              <Link href="/about" className="hover:text-white transition-colors">
                About {authorName} →
              </Link>
            </div>
          </div>

          <Footer />
        </main>
      </div>
    </>
  );
}
