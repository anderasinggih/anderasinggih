<?php

namespace App\Http\Middleware;

use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
            ],
            'siteConfig' => [
                'identity' => SiteSetting::get('identity'),
                'hero' => SiteSetting::get('hero'),
                'metrics' => SiteSetting::get('metrics'),
                'capabilities' => SiteSetting::get('capabilities'),
                'aboutPhotos' => SiteSetting::get('about_photos'),
                'aboutContent' => SiteSetting::get('about_content'),
                'footer' => SiteSetting::get('footer'),
            ],
        ];
    }
}
