import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { Pin, Eye, EyeOff, Trash2, Link2, Check, MessageSquarePlus } from 'lucide-react';
import { ThreadItem } from '@/types/thread';
import { formatRelativeDate } from '@/lib/media';
import { ThreadMediaGrid } from './ThreadMediaGrid';
import { ThreadComposer } from './ThreadComposer';

interface ThreadCardProps {
  thread: ThreadItem;
  authorName: string;
  authorRole: string;
  isOwner: boolean;
  isDetail?: boolean;
  hasConnectorBelow?: boolean;
}

export function ThreadCard({
  thread,
  authorName,
  authorRole,
  isOwner,
  isDetail = false,
  hasConnectorBelow = false,
}: ThreadCardProps) {
  const [copied, setCopied] = useState(false);
  const [showReplyBox, setShowReplyBox] = useState(false);

  const initials = authorName
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const threadHref = thread.slug ? `/threads/${thread.slug}` : null;

  const handleCopyLink = () => {
    if (!threadHref || typeof window === 'undefined') return;
    navigator.clipboard.writeText(`${window.location.origin}${threadHref}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDelete = () => {
    if (!window.confirm('Delete this thread permanently?')) return;
    router.delete(`/owner/threads/${thread.id}`, { preserveScroll: true });
  };

  const handleTogglePin = () => {
    router.post(`/owner/threads/${thread.id}/toggle-pin`, {}, { preserveScroll: true });
  };

  const handleToggleVisibility = () => {
    router.post(`/owner/threads/${thread.id}/toggle-visibility`, {}, { preserveScroll: true });
  };

  const showConnector = hasConnectorBelow || (!isDetail && (thread.replies_count > 0 || (thread.replies && thread.replies.length > 0)));

  return (
    <article className="relative py-6 border-b border-white/[0.08]">
      <div className="flex gap-3.5 sm:gap-4">
        <div className="flex flex-col items-center shrink-0">
          <div className="flex size-10 items-center justify-center rounded-full border border-white/15 bg-black font-sans text-xs font-semibold text-white">
            {initials || 'AS'}
          </div>
          {showConnector && (
            <div className="mt-2 w-px flex-1 min-h-[24px] bg-white/[0.14]" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-sans text-sm font-semibold text-white">
                {authorName}
              </span>
              {authorRole && (
                <span className="hidden sm:inline font-sans text-xs text-white/35">
                  {authorRole}
                </span>
              )}
              <span className="font-sans text-xs text-white/40">
                · {formatRelativeDate(thread.published_at || thread.created_at)}
              </span>
              {thread.is_pinned && (
                <span className="font-sans text-[11px] text-white/55">
                  · Pinned
                </span>
              )}
              {thread.is_hidden && (
                <span className="font-sans text-[11px] text-white/45">
                  · Hidden
                </span>
              )}
            </div>

            {thread.topic && (
              <span className="font-sans text-xs text-white/45">
                {thread.topic}
              </span>
            )}
          </div>

          {thread.title && (
            isDetail || !threadHref ? (
              <h2 className="mt-2 font-sans text-lg sm:text-xl font-medium tracking-tight text-white">
                {thread.title}
              </h2>
            ) : (
              <Link href={threadHref} className="block mt-2 group">
                <h2 className="font-sans text-lg sm:text-xl font-medium tracking-tight text-white group-hover:text-white/80 transition-colors">
                  {thread.title}
                </h2>
              </Link>
            )
          )}

          {isDetail || !threadHref ? (
            <p className="mt-2.5 whitespace-pre-line font-sans text-sm sm:text-[15px] leading-relaxed text-white/80 text-justify">
              {thread.body}
            </p>
          ) : (
            <Link href={threadHref} className="block mt-2.5">
              <p className="whitespace-pre-line font-sans text-sm sm:text-[15px] leading-relaxed text-white/80 hover:text-white transition-colors text-justify">
                {thread.body}
              </p>
            </Link>
          )}

          <ThreadMediaGrid media={thread.media} />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4 font-sans text-xs text-white/45">
              {!isDetail && threadHref && (
                <Link
                  href={threadHref}
                  className="hover:text-white transition-colors"
                >
                  {thread.replies_count > 0
                    ? `Read thread (${thread.replies_count + 1} parts)`
                    : 'Open thread'}
                </Link>
              )}

              {threadHref && (
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-white" /> : <Link2 className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy link'}</span>
                </button>
              )}
            </div>

            {isOwner && (
              <div className="flex items-center gap-2 text-white/45">
                {thread.parent_id === null && (
                  <button
                    type="button"
                    onClick={() => setShowReplyBox((v) => !v)}
                    title="Add continuation to thread"
                    className="inline-flex items-center gap-1 rounded-full border border-white/[0.1] px-2.5 py-1 text-[11px] hover:border-white/30 hover:text-white transition-colors cursor-pointer"
                  >
                    <MessageSquarePlus className="h-3 w-3" />
                    <span>Continue</span>
                  </button>
                )}
                {thread.parent_id === null && (
                  <button
                    type="button"
                    onClick={handleTogglePin}
                    title={thread.is_pinned ? 'Unpin thread' : 'Pin thread'}
                    className={`p-1.5 rounded-full border border-white/[0.08] hover:border-white/30 hover:text-white transition-colors cursor-pointer ${thread.is_pinned ? 'text-white border-white/30' : ''}`}
                  >
                    <Pin className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleToggleVisibility}
                  title={thread.is_hidden ? 'Show thread' : 'Hide thread'}
                  className="p-1.5 rounded-full border border-white/[0.08] hover:border-white/30 hover:text-white transition-colors cursor-pointer"
                >
                  {thread.is_hidden ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  title="Delete thread"
                  className="p-1.5 rounded-full border border-white/[0.08] hover:border-red-400/50 hover:text-red-400 transition-colors cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          {isOwner && showReplyBox && (
            <div className="mt-4">
              <ThreadComposer
                parentId={thread.id}
                placeholder="Continue this thread..."
                submitLabel="Add to thread"
                compact
                onSuccess={() => setShowReplyBox(false)}
              />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
