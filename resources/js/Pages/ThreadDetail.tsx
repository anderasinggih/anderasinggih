import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { PageProps } from '@/types';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { Footer } from '@/Components/ui/footer';
import { ThreadCard } from '@/Components/threads/ThreadCard';
import { ThreadComposer } from '@/Components/threads/ThreadComposer';
import { ThreadItem } from '@/types/thread';
import { formatRelativeDate } from '@/lib/media';
import { useSiteConfig } from '@/data/siteConfig';

interface ThreadDetailProps extends PageProps {
  thread: ThreadItem;
  relatedThreads: ThreadItem[];
  isOwner: boolean;
}

export default function ThreadDetail({ thread, relatedThreads, isOwner }: ThreadDetailProps) {
  const { config } = useSiteConfig();
  const authorName = config.identity.fullName || 'Andera Singgih';
  const authorRole = config.identity.roleTitle || '';
  const replies = thread.replies || [];

  const seoTitle = `${thread.title || thread.body.slice(0, 62)} — ${authorName}`;
  const seoDesc = thread.body.slice(0, 158);

  return (
    <>
      <Head title={seoTitle}>
        <meta head-key="description" name="description" content={seoDesc} />
      </Head>

      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans pb-24 selection:bg-white selection:text-black">
        <MinimalNavbar />

        <main className="mx-auto max-w-7xl px-3.5 sm:px-8 lg:px-12 pt-4 sm:pt-8 pb-20">
          <div className="max-w-3xl">
            <Link
              href="/threads"
              className="inline-flex items-center gap-2 font-sans text-xs text-white/50 hover:text-white transition-colors mb-4"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to threads</span>
            </Link>

            <section>
              <ThreadCard
                thread={thread}
                authorName={authorName}
                authorRole={authorRole}
                isOwner={isOwner}
                isDetail
                hasConnectorBelow={replies.length > 0}
              />

              {replies.map((reply, idx) => (
                <ThreadCard
                  key={reply.id}
                  thread={reply}
                  authorName={authorName}
                  authorRole={authorRole}
                  isOwner={isOwner}
                  isDetail
                  hasConnectorBelow={idx < replies.length - 1}
                />
              ))}
            </section>

            {isOwner && (
              <div className="mt-6">
                <p className="mb-3 font-sans text-xs text-white/45">
                  Add continuation to this thread
                </p>
                <ThreadComposer
                  parentId={thread.id}
                  placeholder="Continue this thread..."
                  submitLabel="Add to thread"
                  compact
                />
              </div>
            )}

            {relatedThreads.length > 0 && (
              <section className="mt-14 border-t border-white/[0.08] pt-8">
                <h2 className="font-sans text-xs uppercase tracking-widest text-white/40 mb-5">
                  More Threads
                </h2>
                <div className="space-y-3">
                  {relatedThreads.map((item) => (
                    <Link
                      key={item.id}
                      href={`/threads/${item.slug}`}
                      className="block rounded-xl border border-white/[0.08] bg-[#050505] p-4 transition-colors hover:border-white/25"
                    >
                      <div className="flex items-center justify-between gap-2 font-sans text-xs text-white/40 mb-1">
                        <span>{item.topic || 'Note'}</span>
                        <span>{formatRelativeDate(item.published_at || item.created_at)}</span>
                      </div>
                      <p className="font-sans text-sm text-white/85 line-clamp-2">
                        {item.title || item.body}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          <Footer />
        </main>
      </div>
    </>
  );
}
