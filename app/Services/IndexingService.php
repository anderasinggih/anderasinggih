<?php

namespace App\Services;

use App\Models\SiteSetting;
use App\Models\Thread;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

class IndexingService
{
    private const INDEXNOW_KEY = 'a8f3d9e2c4b7410f9e6a2d8c5b1f7a3e';

    public function getIndexNowKey(): string
    {
        return self::INDEXNOW_KEY;
    }

    public function notifyUrls(array $urls): void
    {
        if (config('app.env') !== 'production') {
            return;
        }

        $baseUrl = app()->bound('request') && app('request')
            ? rtrim(url('/'), '/')
            : rtrim((string) config('app.url'), '/');
        $host = parse_url($baseUrl, PHP_URL_HOST);
        if (!$host || str_contains($host, 'localhost') || $host === '127.0.0.1') {
            return;
        }

        $cleanUrls = array_values(array_unique(array_filter($urls, fn ($u) => is_string($u) && str_starts_with($u, 'http'))));
        if (empty($cleanUrls)) {
            return;
        }

        try {
            Http::timeout(3)
                ->acceptJson()
                ->post('https://api.indexnow.org/indexnow', [
                    'host' => $host,
                    'key' => $this->getIndexNowKey(),
                    'keyLocation' => $baseUrl . '/' . $this->getIndexNowKey() . '.txt',
                    'urlList' => $cleanUrls,
                ]);
        } catch (\Throwable) {
        }
    }

    public function buildStreamRssXml(): string
    {
        $baseUrl = app()->bound('request') && app('request')
            ? rtrim(url('/'), '/')
            : rtrim((string) config('app.url'), '/');
        $identity = SiteSetting::get('identity', []);
        $siteName = !empty($identity['fullName']) ? trim((string) $identity['fullName']) : 'Andera Singgih';
        $siteDesc = 'Engineering notes, build logs, and visual updates by ' . $siteName . '.';

        $threads = Thread::roots()
            ->published()
            ->whereNotNull('slug')
            ->with(['replies' => fn ($q) => $q->where('is_hidden', false)->orderBy('created_at')])
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->take(30)
            ->get();

        $lastBuildDate = ($threads->first()?->updated_at ?? now())->toRssString();

        $xml = '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
        $xml .= '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">' . "\n";
        $xml .= "  <channel>\n";
        $xml .= '    <title>' . htmlspecialchars($siteName . ' — Stream', ENT_XML1, 'UTF-8') . "</title>\n";
        $xml .= '    <link>' . htmlspecialchars($baseUrl . '/stream', ENT_XML1, 'UTF-8') . "</link>\n";
        $xml .= '    <description>' . htmlspecialchars($siteDesc, ENT_XML1, 'UTF-8') . "</description>\n";
        $xml .= "    <language>en-us</language>\n";
        $xml .= '    <lastBuildDate>' . htmlspecialchars($lastBuildDate, ENT_XML1, 'UTF-8') . "</lastBuildDate>\n";
        $xml .= '    <atom:link href="' . htmlspecialchars($baseUrl . '/stream/feed.xml', ENT_XML1, 'UTF-8') . '" rel="self" type="application/rss+xml" />' . "\n";

        foreach ($threads as $thread) {
            $itemUrl = $baseUrl . '/stream/' . rawurlencode($thread->slug);
            $itemTitle = $thread->title ? trim($thread->title) : Str::limit(preg_replace('/\s+/', ' ', trim($thread->body)), 72, '...');
            $fullBody = trim($thread->body);
            foreach ($thread->replies as $reply) {
                $fullBody .= "\n\n" . trim($reply->body);
            }
            $pubDate = ($thread->published_at ?? $thread->created_at ?? now())->toRssString();

            $xml .= "    <item>\n";
            $xml .= '      <title>' . htmlspecialchars($itemTitle, ENT_XML1, 'UTF-8') . "</title>\n";
            $xml .= '      <link>' . htmlspecialchars($itemUrl, ENT_XML1, 'UTF-8') . "</link>\n";
            $xml .= '      <guid isPermaLink="true">' . htmlspecialchars($itemUrl, ENT_XML1, 'UTF-8') . "</guid>\n";
            $xml .= '      <pubDate>' . htmlspecialchars($pubDate, ENT_XML1, 'UTF-8') . "</pubDate>\n";
            if (!empty($thread->topic)) {
                $xml .= '      <category>' . htmlspecialchars($thread->topic, ENT_XML1, 'UTF-8') . "</category>\n";
            }
            $xml .= '      <description>' . htmlspecialchars($fullBody, ENT_XML1, 'UTF-8') . "</description>\n";

            $firstImage = $this->firstImageUrl($thread, $baseUrl);
            if ($firstImage) {
                $mime = str_ends_with(strtolower($firstImage), '.png')
                    ? 'image/png'
                    : (str_ends_with(strtolower($firstImage), '.webp') ? 'image/webp' : 'image/jpeg');
                $xml .= '      <enclosure url="' . htmlspecialchars($firstImage, ENT_XML1, 'UTF-8') . '" length="0" type="' . $mime . '" />' . "\n";
            }

            $xml .= "    </item>\n";
        }

        $xml .= "  </channel>\n";
        $xml .= "</rss>\n";

        return $xml;
    }

    private function firstImageUrl(Thread $thread, string $baseUrl): ?string
    {
        $allMedia = is_array($thread->media) ? $thread->media : [];
        foreach ($thread->replies as $reply) {
            if (is_array($reply->media)) {
                $allMedia = array_merge($allMedia, $reply->media);
            }
        }
        foreach ($allMedia as $item) {
            if (is_array($item) && !empty($item['url']) && is_string($item['url'])) {
                if (!preg_match('/\.(mp4|webm|mov|ogg|m4v)(\?.*)?$/i', $item['url'])) {
                    return str_starts_with($item['url'], 'http')
                        ? $item['url']
                        : $baseUrl . '/' . ltrim($item['url'], '/');
                }
            }
        }
        return null;
    }
}
