<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Experience;
use App\Models\Project;
use App\Services\OwnerSettingsService;
use App\Services\PortfolioService;
use App\Services\ThreadService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OwnerController extends Controller
{
    public function __construct(
        private readonly OwnerSettingsService $settingsService,
        private readonly PortfolioService $portfolioService,
        private readonly ThreadService $threadService
    ) {}

    public function settings(): Response
    {
        return Inertia::render('Owner/Settings', [
            'systemInfo' => $this->settingsService->getSystemInfo(),
            'categories' => Category::orderBy('order')->get(),
            'projects' => $this->portfolioService->getAllProjectsForOwner(),
            'experiences' => Experience::orderBy('order')->get(),
            'threads' => $this->threadService->getAllForOwner(),
            'config' => $this->settingsService->getSiteConfig(),
        ]);
    }

    public function updateSettings(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'identity' => 'nullable|array',
            'hero' => 'nullable|array',
            'metrics' => 'nullable|array',
            'capabilities' => 'nullable|array',
            'aboutPhotos' => 'nullable|array',
            'about_photos' => 'nullable|array',
            'aboutContent' => 'nullable|array',
            'about_content' => 'nullable|array',
            'footer' => 'nullable|array',
        ]);

        $this->settingsService->updateSettings($data);

        return back()->with('success', 'Settings updated successfully in database.');
    }

    public function storeCategory(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:60|unique:categories,name',
        ]);

        $this->portfolioService->createCategory($validated['name']);

        return back()->with('success', 'Category created successfully.');
    }

    public function updateCategory(Request $request, int $id): RedirectResponse
    {
        $category = Category::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:60|unique:categories,name,' . $id,
        ]);

        $this->portfolioService->updateCategory($category, $validated['name']);

        return back()->with('success', 'Category updated successfully.');
    }

    public function deleteCategory(int $id): RedirectResponse
    {
        $this->portfolioService->deleteCategory(Category::findOrFail($id));

        return back()->with('success', 'Category deleted successfully.');
    }

    public function reorderCategories(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'categories' => 'required|array',
            'categories.*.id' => 'required|exists:categories,id',
            'categories.*.order' => 'required|integer',
        ]);

        $this->portfolioService->reorderCategories($validated['categories']);

        return back()->with('success', 'Categories reordered successfully.');
    }

    public function createProject(): Response
    {
        return Inertia::render('Owner/ProjectEditor', [
            'slug' => null,
            'project' => null,
            'categories' => $this->portfolioService->getCategoriesForEditor(),
        ]);
    }

    public function storeProject(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:projects,slug',
            'subtitle' => 'nullable|string',
            'description' => 'nullable|string',
            'category_id' => 'nullable|exists:categories,id',
            'category' => 'nullable|string',
            'year' => 'nullable|string|max:10',
            'client' => 'nullable|string|max:255',
            'role' => 'nullable|string|max:255',
            'impact' => 'nullable|string',
            'cover_image' => 'nullable|string',
            'coverImage' => 'nullable|string',
            'video_url' => 'nullable|string',
            'videoUrl' => 'nullable|string',
            'live_url' => 'nullable|string',
            'liveUrl' => 'nullable|string',
            'github_url' => 'nullable|string',
            'githubUrl' => 'nullable|string',
            'gallery' => 'nullable|array',
            'tags' => 'nullable|array',
            'stats' => 'nullable|array',
            'overview' => 'nullable|array',
            'challenges' => 'nullable|array',
            'solutions' => 'nullable|array',
            'stack' => 'nullable|array',
            'is_featured' => 'nullable|boolean',
            'is_hidden' => 'nullable|boolean',
        ]);

        $this->portfolioService->createProject($validated);

        return redirect()->route('owner.settings')->with('success', 'Project created successfully in database.');
    }

    public function editProject(string $slug): Response
    {
        $project = Project::where('slug', $slug)->firstOrFail();

        return Inertia::render('Owner/ProjectEditor', [
            'slug' => $slug,
            'project' => $project->toFrontendArray(),
            'categories' => $this->portfolioService->getCategoriesForEditor(),
        ]);
    }

    public function updateProject(Request $request, string $slug): RedirectResponse
    {
        $project = Project::where('slug', $slug)->firstOrFail();

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:projects,slug,' . $project->id,
            'subtitle' => 'nullable|string',
            'description' => 'nullable|string',
            'category_id' => 'nullable|exists:categories,id',
            'category' => 'nullable|string',
            'year' => 'nullable|string|max:10',
            'client' => 'nullable|string|max:255',
            'role' => 'nullable|string|max:255',
            'impact' => 'nullable|string',
            'cover_image' => 'nullable|string',
            'coverImage' => 'nullable|string',
            'video_url' => 'nullable|string',
            'videoUrl' => 'nullable|string',
            'live_url' => 'nullable|string',
            'liveUrl' => 'nullable|string',
            'github_url' => 'nullable|string',
            'githubUrl' => 'nullable|string',
            'gallery' => 'nullable|array',
            'tags' => 'nullable|array',
            'stats' => 'nullable|array',
            'overview' => 'nullable|array',
            'challenges' => 'nullable|array',
            'solutions' => 'nullable|array',
            'stack' => 'nullable|array',
            'is_featured' => 'nullable|boolean',
            'is_hidden' => 'nullable|boolean',
        ]);

        $this->portfolioService->updateProject($project, $validated);

        return redirect()->route('owner.settings')->with('success', 'Project updated successfully in database.');
    }

    public function deleteProject(string $slug): RedirectResponse
    {
        $this->portfolioService->deleteProject(Project::where('slug', $slug)->firstOrFail());

        return redirect()->route('owner.settings')->with('success', 'Project deleted successfully from database.');
    }

    public function toggleProjectVisibility(Request $request, string $slug): RedirectResponse
    {
        $project = Project::where('slug', $slug)->firstOrFail();
        $explicit = $request->has('is_hidden') ? (bool) $request->input('is_hidden') : null;
        $this->portfolioService->toggleProjectVisibility($project, $explicit);

        return back()->with('success', 'Project visibility updated.');
    }

    public function storeExperience(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'role' => 'required|string|max:255',
            'company' => 'required|string|max:255',
            'period' => 'required|string|max:100',
            'description' => 'required|string',
            'tags' => 'nullable|array',
        ]);

        $this->settingsService->createExperience($validated);

        return back()->with('success', 'Experience created successfully.');
    }

    public function updateExperience(Request $request, int $id): RedirectResponse
    {
        $validated = $request->validate([
            'role' => 'required|string|max:255',
            'company' => 'required|string|max:255',
            'period' => 'required|string|max:100',
            'description' => 'required|string',
            'tags' => 'nullable|array',
        ]);

        $this->settingsService->updateExperience(Experience::findOrFail($id), $validated);

        return back()->with('success', 'Experience updated successfully.');
    }

    public function deleteExperience(int $id): RedirectResponse
    {
        $this->settingsService->deleteExperience(Experience::findOrFail($id));

        return back()->with('success', 'Experience deleted successfully.');
    }
}
