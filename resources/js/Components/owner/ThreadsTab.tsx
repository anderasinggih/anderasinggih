import { Link } from '@inertiajs/react';
import { ExternalLink } from 'lucide-react';
import { ThreadItem } from '@/types/thread';
import { ThreadComposer } from '@/Components/threads/ThreadComposer';
import { ThreadCard } from '@/Components/threads/ThreadCard';

interface ThreadsTabProps {
  threads: ThreadItem[];
  authorName: string;
  authorRole: string;
}

export function ThreadsTab({ threads, authorName, authorRole }: ThreadsTabProps) {
  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div>
          <div className="text-xs font-medium text-white/60">
            Threads & Engineering Stream
          </div>
          <div className="font-sans text-sm text-white/70 mt-0.5">
            {threads.length} root threads managed. Each published thread gets its own indexed URL at /threads/slug.
          </div>
        </div>

        <Link
          href="/threads"
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 px-4 font-sans text-xs text-white/80 hover:border-white/40 hover:text-white transition-colors"
        >
          <span>View Public Stream</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>

      <ThreadComposer />

      {threads.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-[#050505] p-10 text-center">
          <p className="font-sans text-sm text-white/50">
            No threads published yet. Write your first thread above.
          </p>
        </div>
      ) : (
        <div>
          {threads.map((thread) => (
            <ThreadCard
              key={thread.id}
              thread={thread}
              authorName={authorName}
              authorRole={authorRole}
              isOwner
            />
          ))}
        </div>
      )}
    </div>
  );
}
