<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome');
});

Route::get('/projects', function () {
    return Inertia::render('Projects');
});

Route::get('/projects/{slug}', function (string $slug) {
    return Inertia::render('ProjectDetail', [
        'slug' => $slug,
    ]);
});

Route::get('/about', function () {
    return Inertia::render('About');
});

Route::get('/contact', function () {
    return Inertia::render('Contact');
});

Route::get('/owner/settings', function () {
    return Inertia::render('Owner/Settings', [
        'systemInfo' => [
            'phpVersion' => PHP_VERSION,
            'laravelVersion' => Application::VERSION,
            'environment' => config('app.env'),
            'debug' => (bool) config('app.debug'),
            'database' => config('database.default'),
            'serverTime' => now()->format('Y-m-d H:i:s T'),
        ],
    ]);
})->name('owner.settings');

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
