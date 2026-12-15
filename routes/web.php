<?php

use App\Http\Controllers\MediaController;
use App\Http\Controllers\OwnerController;
use App\Http\Controllers\PortfolioController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ThreadController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::withoutMiddleware([
    \Illuminate\Cookie\Middleware\EncryptCookies::class,
    \Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse::class,
    \Illuminate\Session\Middleware\StartSession::class,
    \Illuminate\View\Middleware\ShareErrorsFromSession::class,
    \Illuminate\Foundation\Http\Middleware\ValidateCsrfToken::class,
    \App\Http\Middleware\HandleInertiaRequests::class,
    \Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets::class,
])->group(function () {
    Route::get('/sitemap.xml', [PortfolioController::class, 'sitemap'])->name('sitemap');
    Route::get('/llms.txt', [PortfolioController::class, 'llms'])->name('llms');
    Route::get('/stream/feed.xml', [PortfolioController::class, 'streamFeed'])->name('stream.feed');
    Route::get('/a8f3d9e2c4b7410f9e6a2d8c5b1f7a3e.txt', [PortfolioController::class, 'indexNowKey'])->name('indexnow.key');
});

Route::get('/', [PortfolioController::class, 'index'])->name('home');
Route::get('/projects', [PortfolioController::class, 'projects'])->name('projects');
Route::get('/projects/{slug}', [PortfolioController::class, 'projectDetail'])->name('projects.detail');
Route::get('/stream', [ThreadController::class, 'index'])->name('threads.index');
Route::get('/stream/{slug}', [ThreadController::class, 'show'])->name('threads.show');
Route::permanentRedirect('/threads', '/stream');
Route::get('/threads/{slug}', fn (string $slug) => redirect()->route('threads.show', ['slug' => $slug], 301));
Route::get('/about', [PortfolioController::class, 'about'])->name('about');
Route::get('/contact', [PortfolioController::class, 'contact'])->name('contact');

Route::middleware('auth')->group(function () {
    Route::post('/api/upload-media', [MediaController::class, 'upload'])->name('api.upload.media');

    Route::prefix('owner')->name('owner.')->group(function () {
        Route::get('/settings', [OwnerController::class, 'settings'])->name('settings');
        Route::post('/settings', [OwnerController::class, 'updateSettings'])->name('settings.update');

        Route::post('/categories', [OwnerController::class, 'storeCategory'])->name('categories.store');
        Route::put('/categories/{id}', [OwnerController::class, 'updateCategory'])->name('categories.update');
        Route::delete('/categories/{id}', [OwnerController::class, 'deleteCategory'])->name('categories.delete');
        Route::post('/categories/reorder', [OwnerController::class, 'reorderCategories'])->name('categories.reorder');

        Route::get('/projects/create', [OwnerController::class, 'createProject'])->name('projects.create');
        Route::post('/projects', [OwnerController::class, 'storeProject'])->name('projects.store');
        Route::get('/projects/{slug}/edit', [OwnerController::class, 'editProject'])->name('projects.edit');
        Route::put('/projects/{slug}', [OwnerController::class, 'updateProject'])->name('projects.update');
        Route::delete('/projects/{slug}', [OwnerController::class, 'deleteProject'])->name('projects.delete');
        Route::post('/projects/{slug}/toggle-visibility', [OwnerController::class, 'toggleProjectVisibility'])->name('projects.toggle-visibility');

        Route::post('/experiences', [OwnerController::class, 'storeExperience'])->name('experiences.store');
        Route::put('/experiences/{id}', [OwnerController::class, 'updateExperience'])->name('experiences.update');
        Route::delete('/experiences/{id}', [OwnerController::class, 'deleteExperience'])->name('experiences.delete');

        Route::post('/threads', [ThreadController::class, 'store'])->name('threads.store');
        Route::put('/threads/{id}', [ThreadController::class, 'update'])->name('threads.update');
        Route::delete('/threads/{id}', [ThreadController::class, 'destroy'])->name('threads.destroy');
        Route::post('/threads/{id}/toggle-pin', [ThreadController::class, 'togglePin'])->name('threads.toggle-pin');
        Route::post('/threads/{id}/toggle-visibility', [ThreadController::class, 'toggleVisibility'])->name('threads.toggle-visibility');
    });

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

require __DIR__.'/auth.php';
