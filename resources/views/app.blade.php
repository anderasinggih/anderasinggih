<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
        <meta name="theme-color" content="#000000">
        <meta name="mobile-web-app-capable" content="yes">
        <meta name="apple-mobile-web-app-capable" content="yes">
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
        <meta name="apple-mobile-web-app-title" content="Andera">
        <link rel="manifest" href="/manifest.webmanifest">
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">
        <link rel="shortcut icon" href="/favicon.ico">
        <link rel="icon" type="image/png" sizes="192x192" href="/favicon-dark.png" media="(prefers-color-scheme: dark)">
        <link rel="icon" type="image/png" sizes="192x192" href="/favicon-light.png" media="(prefers-color-scheme: light)">
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
        @php
            $seo = \App\Services\SeoService::resolve($page);
        @endphp
        <meta name="robots" content="{{ $seo['isPrivateRoute'] ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' }}">
        <meta name="author" content="{{ $seo['siteName'] }}">
        <link rel="canonical" href="{{ $seo['canonicalUrl'] }}">
        <link rel="alternate" type="application/rss+xml" title="{{ $seo['siteName'] }} — Stream RSS" href="{{ url('/stream/feed.xml') }}">
        @if($seo['description'])
            <meta name="description" content="{{ $seo['description'] }}">
        @endif
        <meta property="og:locale" content="en_US">
        <meta property="og:site_name" content="{{ $seo['siteName'] }}">
        <meta property="og:type" content="{{ $seo['ogType'] }}">
        <meta property="og:url" content="{{ $seo['canonicalUrl'] }}">
        <meta property="og:title" content="{{ $seo['title'] }}">
        @if($seo['description'])
            <meta property="og:description" content="{{ $seo['description'] }}">
        @endif
        @if($seo['image'])
            <meta property="og:image" content="{{ $seo['image'] }}">
            <meta property="og:image:width" content="1200">
            <meta property="og:image:height" content="630">
            <meta property="og:image:alt" content="{{ $seo['imageAlt'] }}">
            <meta name="twitter:image" content="{{ $seo['image'] }}">
        @endif
        <meta name="twitter:card" content="summary_large_image">
        <meta name="twitter:title" content="{{ $seo['title'] }}">
        @if($seo['description'])
            <meta name="twitter:description" content="{{ $seo['description'] }}">
        @endif
        @if(!$seo['isPrivateRoute'])
            <script type="application/ld+json">{!! $seo['jsonLd'] !!}</script>
        @endif
        <title inertia>{{ $seo['title'] }}</title>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Pinyon+Script&display=swap" rel="stylesheet">
        @routes
        @viteReactRefresh
        @vite(['resources/js/app.tsx', "resources/js/Pages/{$page['component']}.tsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
        @if(!$seo['isPrivateRoute'])
            <noscript>
                <main class="bg-black text-white font-sans p-8 max-w-3xl mx-auto">
                    <h1>{{ $seo['title'] }}</h1>
                    @if($seo['siteBio'])
                        <p>{{ $seo['siteBio'] }}</p>
                    @endif
                    <nav>
                        <a href="/">Home</a> |
                        <a href="/projects">Projects</a> |
                        <a href="/stream">Stream</a> |
                        <a href="/about">About</a> |
                        <a href="/contact">Contact</a>
                    </nav>
                    @if(!empty($seo['noscriptThreadDetail']))
                        <article>
                            <h2>{{ $seo['noscriptThreadDetail']['title'] ?: \Illuminate\Support\Str::limit($seo['noscriptThreadDetail']['body'], 90) }}</h2>
                            <p>{{ $seo['noscriptThreadDetail']['body'] }}</p>
                            @foreach(($seo['noscriptThreadDetail']['media'] ?? []) as $mediaItem)
                                @if(!empty($mediaItem['url']) && !preg_match('/\.(mp4|webm|mov|ogg|m4v)(\?.*)?$/i', $mediaItem['url']))
                                    <img src="{{ $mediaItem['url'] }}" alt="{{ $mediaItem['alt'] ?? $seo['title'] }}">
                                @endif
                            @endforeach
                            @foreach(($seo['noscriptThreadDetail']['replies'] ?? []) as $replyItem)
                                <section>
                                    <p>{{ $replyItem['body'] }}</p>
                                    @foreach(($replyItem['media'] ?? []) as $replyMedia)
                                        @if(!empty($replyMedia['url']) && !preg_match('/\.(mp4|webm|mov|ogg|m4v)(\?.*)?$/i', $replyMedia['url']))
                                            <img src="{{ $replyMedia['url'] }}" alt="{{ $replyMedia['alt'] ?? $seo['title'] }}">
                                        @endif
                                    @endforeach
                                </section>
                            @endforeach
                        </article>
                    @endif
                    @if(!empty($seo['noscriptProjects']))
                        <h2>Selected Projects</h2>
                        <ul>
                            @foreach($seo['noscriptProjects'] as $item)
                                <li>
                                    <a href="/projects/{{ rawurlencode($item['slug']) }}">{{ $item['title'] }}</a>
                                    @if(!empty($item['subtitle']))
                                        — {{ $item['subtitle'] }}
                                    @endif
                                </li>
                            @endforeach
                        </ul>
                    @endif
                    @if(!empty($seo['noscriptThreads']))
                        <h2>Recent Stream</h2>
                        <ul>
                            @foreach($seo['noscriptThreads'] as $item)
                                <li>
                                    <a href="/stream/{{ rawurlencode($item['slug']) }}">{{ !empty($item['title']) ? $item['title'] : \Illuminate\Support\Str::limit($item['body'], 90) }}</a>
                                </li>
                            @endforeach
                        </ul>
                    @endif
                </main>
            </noscript>
        @endif
        <script>
            if ('serviceWorker' in navigator) {
                window.addEventListener('load', function () {
                    navigator.serviceWorker.register('/sw.js').catch(function () {});
                });
            }
        </script>
    </body>
</html>
