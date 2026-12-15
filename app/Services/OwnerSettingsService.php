<?php

namespace App\Services;

use App\Models\Experience;
use App\Models\SiteSetting;
use Illuminate\Foundation\Application;

class OwnerSettingsService
{
    public function __construct(
        private readonly MediaUploadService $mediaUploadService,
        private readonly SeoService $seoService
    ) {}

    public function getSystemInfo(): array
    {
        return [
            'phpVersion' => PHP_VERSION,
            'laravelVersion' => Application::VERSION,
            'environment' => config('app.env'),
            'debug' => (bool) config('app.debug'),
            'database' => config('database.default'),
            'serverTime' => now()->format('Y-m-d H:i:s T'),
        ];
    }

    public function getSiteConfig(): array
    {
        return [
            'identity' => SiteSetting::get('identity'),
            'hero' => SiteSetting::get('hero'),
            'metrics' => SiteSetting::get('metrics'),
            'capabilities' => SiteSetting::get('capabilities'),
            'aboutPhotos' => SiteSetting::get('about_photos'),
            'aboutContent' => SiteSetting::get('about_content'),
            'footer' => SiteSetting::get('footer'),
        ];
    }

    public function updateSettings(array $data): void
    {
        if (isset($data['identity'])) {
            $identity = $data['identity'];
            if (!empty($identity['avatar']) && is_string($identity['avatar']) && str_starts_with($identity['avatar'], 'data:image/')) {
                $identity['avatar'] = $this->mediaUploadService->saveBase64Image($identity['avatar'], 'avatar');
            }
            SiteSetting::set('identity', $identity);
            $this->seoService->syncStaticSitemap();
        }
        if (isset($data['hero'])) {
            SiteSetting::set('hero', $data['hero']);
        }
        if (isset($data['metrics'])) {
            SiteSetting::set('metrics', $data['metrics']);
        }
        if (isset($data['capabilities'])) {
            SiteSetting::set('capabilities', $data['capabilities']);
        }

        $aboutPhotos = $data['aboutPhotos'] ?? $data['about_photos'] ?? null;
        if ($aboutPhotos !== null && is_array($aboutPhotos)) {
            SiteSetting::set(
                'about_photos',
                $this->mediaUploadService->normalizeMediaItems($aboutPhotos, 'about')
            );
        }

        $aboutContent = $data['aboutContent'] ?? $data['about_content'] ?? null;
        if ($aboutContent !== null) {
            SiteSetting::set('about_content', $aboutContent);
        }

        if (isset($data['footer'])) {
            SiteSetting::set('footer', $data['footer']);
        }
    }

    public function createExperience(array $validated): Experience
    {
        $maxOrder = Experience::max('order') ?? 0;

        return Experience::create([
            'role' => $validated['role'],
            'company' => $validated['company'],
            'period' => $validated['period'],
            'description' => $validated['description'],
            'tags' => $validated['tags'] ?? [],
            'order' => $maxOrder + 1,
        ]);
    }

    public function updateExperience(Experience $experience, array $validated): Experience
    {
        $experience->update([
            'role' => $validated['role'],
            'company' => $validated['company'],
            'period' => $validated['period'],
            'description' => $validated['description'],
            'tags' => $validated['tags'] ?? $experience->tags,
        ]);

        return $experience;
    }

    public function deleteExperience(Experience $experience): void
    {
        $experience->delete();
    }
}
