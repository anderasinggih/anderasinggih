<?php

namespace App\Services;

use App\Models\Thread;
use Illuminate\Support\Str;

class ThreadService
{
    public function __construct(
        private readonly MediaUploadService $mediaUploadService,
        private readonly IndexingService $indexingService,
        private readonly SeoService $seoService
    ) {}

    public function getPublishedFeed(?string $topic = null): array
    {
        $query = Thread::roots()
            ->published()
            ->withCount(['replies' => fn ($q) => $q->where('is_hidden', false)])
            ->with(['replies' => fn ($q) => $q->where('is_hidden', false)->orderBy('created_at')])
            ->orderByDesc('is_pinned')
            ->orderByDesc('published_at')
            ->orderByDesc('id');

        if ($topic && $topic !== 'All') {
            $query->where('topic', $topic);
        }

        $threads = $query->get()
            ->map(fn (Thread $thread) => $thread->toFrontendArray(true))
            ->values()
            ->all();

        $topics = Thread::roots()
            ->published()
            ->whereNotNull('topic')
            ->where('topic', '!=', '')
            ->distinct()
            ->orderBy('topic')
            ->pluck('topic')
            ->values()
            ->all();

        return [
            'threads' => $threads,
            'topics' => $topics,
            'activeTopic' => $topic ?: 'All',
        ];
    }

    public function getPublishedThreadBySlug(string $slug, bool $allowHidden = false): array
    {
        $query = Thread::roots()->where('slug', $slug);
        if (!$allowHidden) {
            $query->published();
        }

        $thread = $query->with([
            'replies' => fn ($q) => $allowHidden ? $q->orderBy('created_at') : $q->where('is_hidden', false)->orderBy('created_at'),
        ])->firstOrFail();

        $related = Thread::roots()
            ->published()
            ->where('id', '!=', $thread->id)
            ->withCount(['replies' => fn ($q) => $q->where('is_hidden', false)])
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->take(4)
            ->get()
            ->map(fn (Thread $item) => $item->toFrontendArray(false))
            ->values()
            ->all();

        return [
            'thread' => $thread->toFrontendArray(true),
            'relatedThreads' => $related,
        ];
    }

    public function getAllForOwner(): array
    {
        return Thread::roots()
            ->withCount('replies')
            ->with(['replies' => fn ($q) => $q->orderBy('created_at')])
            ->orderByDesc('is_pinned')
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->get()
            ->map(fn (Thread $thread) => $thread->toFrontendArray(true))
            ->values()
            ->all();
    }

    public function createThread(array $validated): Thread
    {
        $parentId = !empty($validated['parent_id']) ? (int) $validated['parent_id'] : null;
        $title = isset($validated['title']) && trim((string) $validated['title']) !== ''
            ? trim((string) $validated['title'])
            : null;
        $body = trim((string) $validated['body']);
        $topic = isset($validated['topic']) && trim((string) $validated['topic']) !== ''
            ? trim((string) $validated['topic'])
            : null;

        $media = is_array($validated['media'] ?? null)
            ? $this->mediaUploadService->normalizeMediaItems($validated['media'], 'thread')
            : [];

        $slug = null;
        if ($parentId === null) {
            $slugSource = !empty($validated['slug']) ? (string) $validated['slug'] : ($title ?: Str::words($body, 8, ''));
            $slug = $this->generateUniqueSlug($slugSource);
        }

        $thread = Thread::create([
            'parent_id' => $parentId,
            'slug' => $slug,
            'title' => $title,
            'body' => $body,
            'media' => $media,
            'topic' => $topic,
            'is_pinned' => $parentId === null && (bool) ($validated['is_pinned'] ?? false),
            'is_hidden' => (bool) ($validated['is_hidden'] ?? false),
            'published_at' => now(),
        ]);

        $this->seoService->syncStaticSitemap();
        $this->notifyPublishedThread($thread);

        return $thread;
    }

    public function updateThread(Thread $thread, array $validated): Thread
    {
        $title = array_key_exists('title', $validated)
            ? (trim((string) $validated['title']) !== '' ? trim((string) $validated['title']) : null)
            : $thread->title;

        $body = array_key_exists('body', $validated)
            ? trim((string) $validated['body'])
            : $thread->body;

        $topic = array_key_exists('topic', $validated)
            ? (trim((string) $validated['topic']) !== '' ? trim((string) $validated['topic']) : null)
            : $thread->topic;

        $media = array_key_exists('media', $validated) && is_array($validated['media'])
            ? $this->mediaUploadService->normalizeMediaItems($validated['media'], 'thread')
            : $thread->media;

        $slug = $thread->slug;
        if ($thread->parent_id === null && !empty($validated['slug']) && $validated['slug'] !== $thread->slug) {
            $slug = $this->generateUniqueSlug((string) $validated['slug'], $thread->id);
        }

        $thread->update([
            'slug' => $slug,
            'title' => $title,
            'body' => $body,
            'media' => $media,
            'topic' => $topic,
            'is_pinned' => array_key_exists('is_pinned', $validated) ? (bool) $validated['is_pinned'] : $thread->is_pinned,
            'is_hidden' => array_key_exists('is_hidden', $validated) ? (bool) $validated['is_hidden'] : $thread->is_hidden,
        ]);

        $fresh = $thread->fresh();
        $this->seoService->syncStaticSitemap();
        $this->notifyPublishedThread($fresh);

        return $fresh;
    }

    public function deleteThread(Thread $thread): void
    {
        $thread->delete();
        $this->seoService->syncStaticSitemap();
    }

    public function togglePin(Thread $thread): Thread
    {
        $thread->is_pinned = !$thread->is_pinned;
        $thread->save();
        return $thread;
    }

    public function toggleVisibility(Thread $thread): Thread
    {
        $thread->is_hidden = !$thread->is_hidden;
        $thread->save();
        $this->seoService->syncStaticSitemap();
        return $thread;
    }

    public function generateUniqueSlug(string $source, ?int $ignoreId = null): string
    {
        $base = Str::slug(Str::limit($source, 72, ''));
        if ($base === '') {
            $base = 'note-' . Str::lower(Str::random(6));
        }

        $slug = $base;
        $counter = 2;

        while (
            Thread::where('slug', $slug)
                ->when($ignoreId !== null, fn ($q) => $q->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = $base . '-' . $counter;
            $counter++;
        }

        return $slug;
    }

    private function notifyPublishedThread(Thread $thread): void
    {
        if ($thread->is_hidden) {
            return;
        }

        $root = $thread->parent_id === null ? $thread : Thread::find($thread->parent_id);
        if (!$root || $root->is_hidden || empty($root->slug)) {
            return;
        }

        $baseUrl = app()->bound('request') && app('request')
            ? rtrim(url('/'), '/')
            : rtrim((string) config('app.url'), '/');
        $this->indexingService->notifyUrls([
            $baseUrl . '/stream/' . rawurlencode($root->slug),
            $baseUrl . '/stream',
            $baseUrl . '/',
        ]);
    }
}
