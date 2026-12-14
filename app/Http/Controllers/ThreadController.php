<?php

namespace App\Http\Controllers;

use App\Models\Thread;
use App\Services\ThreadService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ThreadController extends Controller
{
    public function __construct(
        private readonly ThreadService $threadService
    ) {}

    public function index(Request $request): Response
    {
        $topic = $request->query('topic');

        return Inertia::render('Threads', [
            ...$this->threadService->getPublishedFeed(is_string($topic) ? $topic : null),
            'isOwner' => $request->user() !== null,
        ]);
    }

    public function show(Request $request, string $slug): Response
    {
        $isOwner = $request->user() !== null;

        return Inertia::render('ThreadDetail', [
            ...$this->threadService->getPublishedThreadBySlug($slug, $isOwner),
            'isOwner' => $isOwner,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'parent_id' => 'nullable|integer|exists:threads,id',
            'slug' => 'nullable|string|max:160',
            'title' => 'nullable|string|max:160',
            'body' => 'required|string|max:5000',
            'topic' => 'nullable|string|max:48',
            'media' => 'nullable|array|max:4',
            'media.*.url' => 'required|string',
            'media.*.type' => 'nullable|string|in:image,video',
            'media.*.alt' => 'nullable|string|max:160',
            'is_pinned' => 'nullable|boolean',
            'is_hidden' => 'nullable|boolean',
        ]);

        $thread = $this->threadService->createThread($validated);

        if ($thread->parent_id === null && $request->boolean('redirect_to_thread')) {
            return redirect()->route('threads.show', ['slug' => $thread->slug])
                ->with('success', 'Thread published.');
        }

        return back()->with('success', 'Thread published.');
    }

    public function update(Request $request, int $id): RedirectResponse
    {
        $thread = Thread::findOrFail($id);

        $validated = $request->validate([
            'slug' => 'nullable|string|max:160',
            'title' => 'nullable|string|max:160',
            'body' => 'required|string|max:5000',
            'topic' => 'nullable|string|max:48',
            'media' => 'nullable|array|max:4',
            'media.*.url' => 'required|string',
            'media.*.type' => 'nullable|string|in:image,video',
            'media.*.alt' => 'nullable|string|max:160',
            'is_pinned' => 'nullable|boolean',
            'is_hidden' => 'nullable|boolean',
        ]);

        $this->threadService->updateThread($thread, $validated);

        return back()->with('success', 'Thread updated.');
    }

    public function destroy(int $id): RedirectResponse
    {
        $thread = Thread::findOrFail($id);
        $wasRoot = $thread->parent_id === null;
        $this->threadService->deleteThread($thread);

        if ($wasRoot && str_contains((string) url()->previous(), '/threads/')) {
            return redirect()->route('threads.index')->with('success', 'Thread deleted.');
        }

        return back()->with('success', 'Thread deleted.');
    }

    public function togglePin(int $id): RedirectResponse
    {
        $thread = Thread::findOrFail($id);
        $this->threadService->togglePin($thread);

        return back()->with('success', 'Thread pin status updated.');
    }

    public function toggleVisibility(int $id): RedirectResponse
    {
        $thread = Thread::findOrFail($id);
        $this->threadService->toggleVisibility($thread);

        return back()->with('success', 'Thread visibility updated.');
    }
}
