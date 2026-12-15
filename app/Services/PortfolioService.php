<?php

namespace App\Services;

use App\Models\Category;
use App\Models\Experience;
use App\Models\Project;
use App\Models\SiteSetting;
use App\Models\Thread;
use Illuminate\Support\Str;

class PortfolioService
{
    public function __construct(
        private readonly MediaUploadService $mediaUploadService,
        private readonly SeoService $seoService
    ) {}

    public function getHomeData(): array
    {
        $projects = Project::where('is_hidden', false)
            ->orderBy('order')
            ->get()
            ->map(fn (Project $p) => $p->toFrontendArray())
            ->values()
            ->all();

        $latestThreads = Thread::roots()
            ->published()
            ->whereNotNull('slug')
            ->withCount(['replies' => fn ($q) => $q->where('is_hidden', false)])
            ->orderByDesc('is_pinned')
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->take(3)
            ->get()
            ->map(fn (Thread $t) => $t->toFrontendArray(false))
            ->values()
            ->all();

        return [
            'projects' => $projects,
            'latestThreads' => $latestThreads,
            'metrics' => SiteSetting::get('metrics', []),
            'capabilities' => SiteSetting::get('capabilities', []),
        ];
    }

    public function getProjectsData(): array
    {
        $categories = Category::orderBy('order')->pluck('name')->all();
        $projects = Project::where('is_hidden', false)
            ->orderBy('order')
            ->get()
            ->map(fn (Project $p) => $p->toFrontendArray())
            ->values()
            ->all();

        return [
            'projects' => $projects,
            'categories' => $categories,
        ];
    }

    public function getProjectDetail(string $slug): array
    {
        $project = Project::where('slug', $slug)->firstOrFail();

        $relatedProjects = Project::where('slug', '!=', $slug)
            ->where('is_hidden', false)
            ->orderBy('order')
            ->take(3)
            ->get()
            ->map(fn (Project $p) => $p->toFrontendArray())
            ->values()
            ->all();

        return [
            'slug' => $slug,
            'project' => $project->toFrontendArray(),
            'relatedProjects' => $relatedProjects,
        ];
    }

    public function getAboutData(): array
    {
        return [
            'photos' => SiteSetting::get('about_photos', []),
            'aboutContent' => SiteSetting::get('about_content', []),
            'experiences' => Experience::orderBy('order')->get()->toArray(),
        ];
    }

    public function getContactData(): array
    {
        return [
            'identity' => SiteSetting::get('identity', []),
        ];
    }

    public function getAllProjectsForOwner(): array
    {
        return Project::orderBy('order')
            ->get()
            ->map(fn (Project $p) => $p->toFrontendArray())
            ->values()
            ->all();
    }

    public function getCategoriesForEditor(): array
    {
        return Category::orderBy('order')->get(['id', 'name', 'slug'])->all();
    }

    public function createCategory(string $name): Category
    {
        $maxOrder = Category::max('order') ?? 0;

        return Category::create([
            'name' => trim($name),
            'slug' => Str::slug($name),
            'order' => $maxOrder + 1,
        ]);
    }

    public function updateCategory(Category $category, string $name): Category
    {
        $oldName = $category->name;

        $category->update([
            'name' => trim($name),
            'slug' => Str::slug($name),
        ]);

        Project::where('category_id', $category->id)
            ->orWhere('category', $oldName)
            ->update([
                'category' => $category->name,
                'category_id' => $category->id,
            ]);

        return $category;
    }

    public function deleteCategory(Category $category): void
    {
        $category->delete();
    }

    public function reorderCategories(array $categories): void
    {
        foreach ($categories as $item) {
            Category::where('id', $item['id'])->update(['order' => $item['order']]);
        }
    }

    public function createProject(array $validated): Project
    {
        $coverImage = $this->mediaUploadService->saveBase64Image(
            $validated['cover_image'] ?? $validated['coverImage'] ?? null,
            'cover'
        );

        $gallery = is_array($validated['gallery'] ?? null)
            ? $this->mediaUploadService->normalizeMediaItems($validated['gallery'], 'gallery')
            : [];

        [$categoryId, $categoryName] = $this->resolveCategory(
            $validated['category_id'] ?? null,
            $validated['category'] ?? null
        );

        $maxOrder = Project::max('order') ?? 0;

        $project = Project::create([
            'slug' => Str::slug($validated['slug']),
            'title' => $validated['title'],
            'subtitle' => $validated['subtitle'] ?? null,
            'description' => $validated['description'] ?? null,
            'category_id' => $categoryId,
            'category' => $categoryName ?? 'Selected',
            'year' => $validated['year'] ?? date('Y'),
            'client' => $validated['client'] ?? null,
            'role' => $validated['role'] ?? null,
            'impact' => $validated['impact'] ?? null,
            'cover_image' => $coverImage,
            'video_url' => $validated['video_url'] ?? $validated['videoUrl'] ?? null,
            'live_url' => $validated['live_url'] ?? $validated['liveUrl'] ?? null,
            'github_url' => $validated['github_url'] ?? $validated['githubUrl'] ?? null,
            'gallery' => $gallery,
            'tags' => $validated['tags'] ?? [],
            'stats' => $validated['stats'] ?? ['label' => 'Impact', 'value' => 'Production', 'sub' => 'Deployed'],
            'overview' => $validated['overview'] ?? [],
            'challenges' => $validated['challenges'] ?? [],
            'solutions' => $validated['solutions'] ?? [],
            'stack' => $validated['stack'] ?? [],
            'is_featured' => (bool) ($validated['is_featured'] ?? true),
            'is_hidden' => (bool) ($validated['is_hidden'] ?? false),
            'order' => $maxOrder + 1,
        ]);

        $this->seoService->syncStaticSitemap();

        return $project;
    }

    public function updateProject(Project $project, array $validated): Project
    {
        $rawCover = $validated['cover_image'] ?? $validated['coverImage'] ?? $project->cover_image;
        $coverImage = $this->mediaUploadService->saveBase64Image($rawCover, 'cover');

        $videoUrl = array_key_exists('video_url', $validated)
            ? $validated['video_url']
            : (array_key_exists('videoUrl', $validated) ? $validated['videoUrl'] : $project->video_url);

        $gallery = array_key_exists('gallery', $validated) && is_array($validated['gallery'])
            ? $this->mediaUploadService->normalizeMediaItems($validated['gallery'], 'gallery')
            : $project->gallery;

        [$categoryId, $categoryName] = $this->resolveCategory(
            array_key_exists('category_id', $validated) ? $validated['category_id'] : $project->category_id,
            $validated['category'] ?? $project->category
        );

        $project->update([
            'slug' => Str::slug($validated['slug']),
            'title' => $validated['title'],
            'subtitle' => $validated['subtitle'] ?? null,
            'description' => $validated['description'] ?? null,
            'category_id' => $categoryId,
            'category' => $categoryName ?? $project->category,
            'year' => $validated['year'] ?? $project->year,
            'client' => $validated['client'] ?? null,
            'role' => $validated['role'] ?? null,
            'impact' => $validated['impact'] ?? null,
            'cover_image' => $coverImage,
            'video_url' => $videoUrl,
            'live_url' => $validated['live_url'] ?? $validated['liveUrl'] ?? $project->live_url,
            'github_url' => $validated['github_url'] ?? $validated['githubUrl'] ?? $project->github_url,
            'gallery' => $gallery,
            'tags' => $validated['tags'] ?? $project->tags,
            'stats' => $validated['stats'] ?? $project->stats,
            'overview' => $validated['overview'] ?? $project->overview,
            'challenges' => $validated['challenges'] ?? $project->challenges,
            'solutions' => $validated['solutions'] ?? $project->solutions,
            'stack' => $validated['stack'] ?? $project->stack,
            'is_featured' => isset($validated['is_featured']) ? (bool) $validated['is_featured'] : $project->is_featured,
            'is_hidden' => isset($validated['is_hidden']) ? (bool) $validated['is_hidden'] : $project->is_hidden,
        ]);

        $this->seoService->syncStaticSitemap();

        return $project;
    }

    public function deleteProject(Project $project): void
    {
        $project->delete();
        $this->seoService->syncStaticSitemap();
    }

    public function toggleProjectVisibility(Project $project, ?bool $explicitHidden = null): Project
    {
        $project->is_hidden = $explicitHidden !== null ? $explicitHidden : !$project->is_hidden;
        $project->save();
        $this->seoService->syncStaticSitemap();
        return $project;
    }

    private function resolveCategory(?int $categoryId, ?string $categoryName): array
    {
        if ($categoryId) {
            $cat = Category::find($categoryId);
            if ($cat) {
                return [$cat->id, $cat->name];
            }
        } elseif ($categoryName) {
            $cat = Category::where('name', $categoryName)->first();
            if ($cat) {
                return [$cat->id, $cat->name];
            }
        }

        return [$categoryId, $categoryName];
    }
}
