import { Link } from '@inertiajs/react';
import { ExternalLink } from 'lucide-react';
import { ThreadItem } from '@/types/thread';
import { ThreadComposer } from '@/Components/threads/ThreadComposer';
import { ThreadCard } from '@/Components/threads/ThreadCard';

interface ThreadsTabProps {
  threads: ThreadItem[];
  authorName: string;
  authorRole: string;
  authorAvatar?: string;
}

export function ThreadsTab({ threads, authorName, authorRole, authorAvatar }: ThreadsTabProps) {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <p className="studio-section-label mb-0">Stream ({threads.length})</p>
        <Link href="/stream" className="studio-btn-secondary h-9 px-3.5">
          <span>Public Stream</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>

      <ThreadComposer placeholder="What's new?" />

      {threads.length === 0 ? (
        <div className="studio-card p-10 text-center">
          <p className="font-sans text-sm text-white/45">
            No posts yet. Publish your first update above.
          </p>
        </div>
      ) : (
        <div className="studio-card px-4 sm:px-5">
          {threads.map((thread) => (
            <ThreadCard
              key={thread.id}
              thread={thread}
              authorName={authorName}
              authorRole={authorRole}
              authorAvatar={authorAvatar}
              isOwner
            />
          ))}
        </div>
      )}
    </div>
  );
}
