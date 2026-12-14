import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { Pin, Eye, EyeOff, Trash2, Link2, Check, MessageCircle, Send, Search } from 'lucide-react';
import { ThreadItem } from '@/types/thread';
import { formatRelativeDate } from '@/lib/media';
import { ThreadMediaGrid } from './ThreadMediaGrid';
import { ThreadComposer } from './ThreadComposer';
import { AuthorAvatar } from '@/Components/ui/author-avatar';

interface ThreadCardProps {
  thread: ThreadItem;
  authorName: string;
  authorRole: string;
  authorAvatar?: string;
  isOwner: boolean;
  isDetail?: boolean;
  hasConnectorBelow?: boolean;
}

export function ThreadCard({
  thread,
  authorName,
  authorAvatar,
  isOwner,
  isDetail = false,
  hasConnectorBelow = false,
}: ThreadCardProps) {
  const [copied, setCopied] = useState(false);
  const [showReplyBox, setShowReplyBox] = useState(false);

  const postHref = thread.slug ? `/stream/${thread.slug}` : null;

  const handleInspectInGoogle = () => {
    if (!postHref || typeof window === 'undefined') return;
    const fullUrl = `${window.location.origin}${postHref}`;
    navigator.clipboard?.writeText(fullUrl).catch(() => {});
    const gscUrl = `https://search.google.com/search-console?resource_id=${encodeURIComponent(`sc-domain:${window.location.hostname}`)}`;
    window.open(gscUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyLink = () => {
    if (!postHref || typeof window === 'undefined') return;
    navigator.clipboard.writeText(`${window.location.origin}${postHref}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDelete = () => {
    if (!window.confirm('Delete this post permanently?')) return;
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
    <article className="relative py-5 border-b border-white/[0.08]">
      <div className="flex gap-3">
        <div className="flex flex-col items-center shrink-0">
          <Link href="/about" className="block">
            <AuthorAvatar src={authorAvatar} name={authorName} sizeClass="size-9 sm:size-10" />
          </Link>
          {showConnector && (
            <div className="mt-2 w-[1.5px] flex-1 min-h-[20px] rounded-full bg-white/[0.15]" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-sans text-[14px] font-semibold text-white truncate">
                {authorName}
              </span>
              <span className="font-sans text-xs text-white/40 shrink-0">
                {formatRelativeDate(thread.published_at || thread.created_at)}
              </span>
              {thread.is_pinned && (
                <span className="font-sans text-[11px] text-white/45 shrink-0">
                  · Pinned
                </span>
              )}
              {thread.is_hidden && (
                <span className="font-sans text-[11px] text-white/40 shrink-0">
                  · Hidden
                </span>
              )}
            </div>

            {thread.topic && (
              <span className="font-sans text-xs text-white/40 shrink-0">
                {thread.topic}
              </span>
            )}
          </div>

          {thread.title && (
            isDetail || !postHref ? (
              <h2 className="mt-1.5 font-sans text-base sm:text-lg font-semibold tracking-tight text-white">
                {thread.title}
              </h2>
            ) : (
              <Link href={postHref} className="block mt-1.5 group">
                <h2 className="font-sans text-base sm:text-lg font-semibold tracking-tight text-white group-hover:text-white/80 transition-colors">
                  {thread.title}
                </h2>
              </Link>
            )
          )}

          {isDetail || !postHref ? (
            <p className="mt-1.5 whitespace-pre-line font-sans text-[15px] leading-[1.55] text-white/90 text-justify">
              {thread.body}
            </p>
          ) : (
            <Link href={postHref} className="block mt-1.5">
              <p className="whitespace-pre-line font-sans text-[15px] leading-[1.55] text-white/90 hover:text-white transition-colors text-justify">
                {thread.body}
              </p>
            </Link>
          )}

          <ThreadMediaGrid media={thread.media} />

          <div className="mt-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-4 text-white/45">
              {!isDetail && postHref && (
                <Link
                  href={postHref}
                  className="inline-flex items-center gap-1.5 font-sans text-xs hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{thread.replies_count > 0 ? thread.replies_count : ''}</span>
                </Link>
              )}

              {postHref && (
                <button
                  type="button"
                  onClick={handleCopyLink}
                  title="Copy link"
                  className="inline-flex items-center gap-1.5 font-sans text-xs hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? <Check className="h-4 w-4 text-white" /> : <Send className="h-3.5 w-3.5" />}
                  {copied && <span className="text-white">Copied</span>}
                </button>
              )}

              {!isDetail && postHref && (
                <Link
                  href={postHref}
                  className="inline-flex items-center gap-1 font-sans text-xs hover:text-white transition-colors"
                >
                  <Link2 className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>

            {isOwner && (
              <div className="flex items-center gap-1.5 text-white/45">
                {thread.parent_id === null && (
                  <button
                    type="button"
                    onClick={() => setShowReplyBox((v) => !v)}
                    className="rounded-full border border-white/[0.1] px-2.5 py-1 font-sans text-[11px] hover:border-white/30 hover:text-white transition-colors cursor-pointer"
                  >
                    + Add
                  </button>
                )}
                {thread.parent_id === null && postHref && (
                  <button
                    type="button"
                    onClick={handleInspectInGoogle}
                    title="Copy URL & open Google Search Console"
                    className="p-1.5 rounded-full hover:bg-white/[0.06] hover:text-white transition-colors cursor-pointer"
                  >
                    <Search className="h-3.5 w-3.5" />
                  </button>
                )}
                {thread.parent_id === null && (
                  <button
                    type="button"
                    onClick={handleTogglePin}
                    title={thread.is_pinned ? 'Unpin' : 'Pin'}
                    className={`p-1.5 rounded-full hover:bg-white/[0.06] hover:text-white transition-colors cursor-pointer ${thread.is_pinned ? 'text-white' : ''}`}
                  >
                    <Pin className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleToggleVisibility}
                  title={thread.is_hidden ? 'Show' : 'Hide'}
                  className="p-1.5 rounded-full hover:bg-white/[0.06] hover:text-white transition-colors cursor-pointer"
                >
                  {thread.is_hidden ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  title="Delete"
                  className="p-1.5 rounded-full hover:bg-white/[0.06] hover:text-red-400 transition-colors cursor-pointer"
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
                placeholder="Add to this stream..."
                submitLabel="Post"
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
