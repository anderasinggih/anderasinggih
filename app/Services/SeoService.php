<?php

namespace App\Services;

use App\Models\Project;
use App\Models\SiteSetting;
use App\Models\Thread;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

class SeoService
{
    public static function resolve(array $page): array
    {
        $identity = SiteSetting::get('identity', []);
        $aboutContent = SiteSetting::get('about_content', []);
        $capabilities = SiteSetting::get('capabilities', []);

        $siteName = !empty($identity['fullName']) ? trim((string) $identity['fullName']) : config('app.name', 'Andera Singgih');
        $siteRole = !empty($identity['roleTitle']) ? trim((string) $identity['roleTitle']) : 'Software Engineer & Fullstack Developer';
        $siteBio = !empty($identity['bio']) ? trim((string) $identity['bio']) : '';
        $siteLocation = !empty($identity['location']) ? trim((string) $identity['location']) : '';

        $siteUrl = rtrim(url('/'), '/');
        $canonicalUrl = url()->current();
        $component = (string) ($page['component'] ?? '');
        $props = $page['props'] ?? [];
        $propProject = $props['project'] ?? null;
        $propThread = $props['thread'] ?? null;

        $isPrivateRoute = request()->is(
            'owner*',
            'dashboard*',
            'profile*',
            'login',
            'register',
            'forgot-password',
            'reset-password*'
        );

        $avatarUrl = !empty($identity['avatar']) && is_string($identity['avatar'])
            ? self::absoluteUrl(trim($identity['avatar']), $siteUrl)
            : '';

        $defaultOgImage = $avatarUrl
            ?: (file_exists(public_path('images/anderas-portrait.jpg'))
                ? $siteUrl . '/images/anderas-portrait.jpg'
                : (file_exists(public_path('images/og-cover.png')) ? $siteUrl . '/images/og-cover.png' : ''));

        $socials = array_values(array_filter(
            is_array($identity['socials'] ?? null) ? $identity['socials'] : [],
            fn ($url) => is_string($url) && str_starts_with(trim($url), 'http')
        ));

        $knowsAbout = self::collectSkills($aboutContent, $capabilities);

        $title = $siteName . ($siteRole ? ' — ' . $siteRole : '');
        $description = self::truncate($siteBio ?: ($siteName . ' — ' . $siteRole . '. Portfolio, case studies, and fullstack software engineering.'), 158);
        $ogType = 'website';
        $image = $defaultOgImage;
        $imageAlt = $siteName . ' — ' . $siteRole;
        $breadcrumbs = [];

        if ($component === 'Projects') {
            $title = 'Projects & Case Studies — ' . $siteName;
            $description = self::truncate('Curated archive of web applications, SaaS platforms, OSS monitoring dashboards, and fullstack engineering projects by ' . $siteName . '.', 158);
            $breadcrumbs = [
                ['name' => 'Home', 'url' => $siteUrl . '/'],
                ['name' => 'Projects', 'url' => $siteUrl . '/projects'],
            ];
        } elseif ($component === 'ProjectDetail' && is_array($propProject) && !empty($propProject['title'])) {
            $projectTitle = trim((string) $propProject['title']);
            $projectSubtitle = trim((string) ($propProject['subtitle'] ?? ''));
            $projectDesc = trim((string) ($propProject['description'] ?? ''));
            $stackList = array_slice(self::extractStringList($propProject['stack'] ?? []), 0, 5);
            $stackSuffix = !empty($stackList) ? ' Built with ' . implode(', ', $stackList) . '.' : '';

            $title = $projectTitle . ' — Case Study | ' . $siteName;
            $rawDesc = $projectSubtitle ?: $projectDesc;
            $description = self::truncate(trim($rawDesc . $stackSuffix) ?: ($projectTitle . ' case study by ' . $siteName . '.'), 158);
            $ogType = 'article';

            if (!empty($propProject['coverImage']) && !self::isVideo((string) $propProject['coverImage'])) {
                $image = self::absoluteUrl((string) $propProject['coverImage'], $siteUrl);
                $imageAlt = $projectTitle . ' — ' . $siteName;
            }

            $breadcrumbs = [
                ['name' => 'Home', 'url' => $siteUrl . '/'],
                ['name' => 'Projects', 'url' => $siteUrl . '/projects'],
                ['name' => $projectTitle, 'url' => $canonicalUrl],
            ];
        } elseif ($component === 'Threads') {
            $title = 'Stream — ' . $siteName;
            $description = self::truncate('Real-time engineering notes, build logs, visual updates, and architecture thoughts by ' . $siteName . '.', 158);
            $breadcrumbs = [
                ['name' => 'Home', 'url' => $siteUrl . '/'],
                ['name' => 'Stream', 'url' => $siteUrl . '/stream'],
            ];
        } elseif ($component === 'ThreadDetail' && is_array($propThread) && !empty($propThread['body'])) {
            $threadTitle = !empty($propThread['title'])
                ? trim((string) $propThread['title'])
                : self::truncate((string) $propThread['body'], 62);
            $title = $threadTitle . ' — ' . $siteName;
            $description = self::truncate((string) $propThread['body'], 158);
            $ogType = 'article';

            $allThreadImages = self::collectThreadImages($propThread, $siteUrl);
            if (!empty($allThreadImages)) {
                $image = $allThreadImages[0]['url'];
                $imageAlt = $allThreadImages[0]['alt'] ?: $threadTitle;
            }

            $breadcrumbs = [
                ['name' => 'Home', 'url' => $siteUrl . '/'],
                ['name' => 'Stream', 'url' => $siteUrl . '/stream'],
                ['name' => $threadTitle, 'url' => $canonicalUrl],
            ];
        } elseif ($component === 'About') {
            $fullNameVariant = str_contains(strtolower($siteName), 'pratama')
                ? $siteName
                : $siteName . ' Pratama (' . $siteName . ')';
            $title = 'About ' . $fullNameVariant . ' — ' . $siteRole;
            $philosophy = trim((string) ($aboutContent['philosophy'] ?? ''));
            $description = self::truncate($siteBio ?: ($philosophy ?: ('Background, engineering experience, and technical competencies of ' . $fullNameVariant . '.')), 158);
            $breadcrumbs = [
                ['name' => 'Home', 'url' => $siteUrl . '/'],
                ['name' => 'About', 'url' => $siteUrl . '/about'],
            ];
        } elseif ($component === 'Contact') {
            $title = 'Contact ' . $siteName . ' — ' . $siteRole;
            $locationPart = $siteLocation ? ' Based in ' . $siteLocation . '.' : '';
            $description = self::truncate('Get in touch with ' . $siteName . ' for software engineering, fullstack Laravel & React development, and technical collaborations.' . $locationPart, 158);
            $breadcrumbs = [
                ['name' => 'Home', 'url' => $siteUrl . '/'],
                ['name' => 'Contact', 'url' => $siteUrl . '/contact'],
            ];
        }

        $personNode = array_filter([
            '@type' => 'Person',
            '@id' => $siteUrl . '/#person',
            'name' => $siteName,
            'givenName' => 'Andera',
            'additionalName' => 'Singgih',
            'familyName' => 'Pratama',
            'alternateName' => [
                'Andera Singgih Pratama',
                'Andera Singgih',
                'Andera Pratama',
                'anderasinggih',
            ],
            'jobTitle' => $siteRole ?: null,
            'url' => $siteUrl,
            'image' => $defaultOgImage ?: null,
            'description' => $siteBio ?: null,
            'sameAs' => !empty($socials) ? $socials : null,
            'knowsAbout' => !empty($knowsAbout) ? $knowsAbout : null,
            'alumniOf' => [
                '@type' => 'CollegeOrUniversity',
                'name' => 'Telkom University',
                'sameAs' => 'https://telkomuniversity.ac.id',
            ],
            'worksFor' => [
                '@type' => 'Organization',
                'name' => 'Huawei',
            ],
            'address' => $siteLocation ? [
                '@type' => 'PostalAddress',
                'addressLocality' => $siteLocation,
            ] : null,
        ]);

        $websiteNode = [
            '@type' => 'WebSite',
            '@id' => $siteUrl . '/#website',
            'url' => $siteUrl,
            'name' => $siteName,
            'alternateName' => [
                'Andera Singgih Pratama',
                'anderasinggih',
                'anderasinggih.my.id',
                'Andera Pratama',
            ],
            'description' => $siteBio ?: $title,
            'publisher' => ['@id' => $siteUrl . '/#person'],
        ];

        $graph = [$websiteNode, $personNode];

        if (!empty($breadcrumbs)) {
            $graph[] = [
                '@type' => 'BreadcrumbList',
                'itemListElement' => array_map(function ($crumb, $idx) {
                    return [
                        '@type' => 'ListItem',
                        'position' => $idx + 1,
                        'name' => $crumb['name'],
                        'item' => $crumb['url'],
                    ];
                }, $breadcrumbs, array_keys($breadcrumbs)),
            ];
        }

        if ($component === 'Projects') {
            $projectsList = is_array($props['projects'] ?? null) ? $props['projects'] : [];
            $graph[] = [
                '@type' => 'CollectionPage',
                'name' => $title,
                'url' => $canonicalUrl,
                'description' => $description,
                'isPartOf' => ['@id' => $siteUrl . '/#website'],
                'mainEntity' => [
                    '@type' => 'ItemList',
                    'numberOfItems' => count($projectsList),
                    'itemListElement' => array_map(function ($item, $idx) use ($siteUrl) {
                        return [
                            '@type' => 'ListItem',
                            'position' => $idx + 1,
                            'name' => $item['title'] ?? '',
                            'url' => $siteUrl . '/projects/' . rawurlencode((string) ($item['slug'] ?? '')),
                        ];
                    }, $projectsList, array_keys($projectsList)),
                ],
            ];
        } elseif ($component === 'Threads') {
            $threadsList = is_array($props['threads'] ?? null) ? $props['threads'] : [];
            $graph[] = [
                '@type' => 'CollectionPage',
                'name' => $title,
                'url' => $canonicalUrl,
                'description' => $description,
                'isPartOf' => ['@id' => $siteUrl . '/#website'],
                'mainEntity' => [
                    '@type' => 'ItemList',
                    'numberOfItems' => count($threadsList),
                    'itemListElement' => array_map(function ($item, $idx) use ($siteUrl) {
                        $label = !empty($item['title']) ? $item['title'] : self::truncate((string) ($item['body'] ?? ''), 70);
                        return [
                            '@type' => 'ListItem',
                            'position' => $idx + 1,
                            'name' => $label,
                            'url' => $siteUrl . '/stream/' . rawurlencode((string) ($item['slug'] ?? '')),
                        ];
                    }, $threadsList, array_keys($threadsList)),
                ],
            ];
        } elseif ($component === 'ThreadDetail' && is_array($propThread) && !empty($propThread['body'])) {
            $fullBody = trim((string) $propThread['body']);
            $replyCount = 0;
            if (!empty($propThread['replies']) && is_array($propThread['replies'])) {
                $replyCount = count($propThread['replies']);
                foreach ($propThread['replies'] as $reply) {
                    if (!empty($reply['body'])) {
                        $fullBody .= "\n\n" . trim((string) $reply['body']);
                    }
                }
            }
            $threadImages = array_map(fn ($img) => $img['url'], self::collectThreadImages($propThread, $siteUrl));
            $graph[] = array_filter([
                '@type' => 'SocialMediaPosting',
                'headline' => !empty($propThread['title']) ? trim((string) $propThread['title']) : self::truncate((string) $propThread['body'], 110),
                'articleBody' => $fullBody,
                'wordCount' => str_word_count($fullBody),
                'commentCount' => $replyCount > 0 ? $replyCount : null,
                'url' => $canonicalUrl,
                'image' => !empty($threadImages) ? (count($threadImages) === 1 ? $threadImages[0] : $threadImages) : ($image ?: null),
                'author' => ['@id' => $siteUrl . '/#person'],
                'publisher' => ['@id' => $siteUrl . '/#person'],
                'datePublished' => !empty($propThread['published_at']) ? $propThread['published_at'] : null,
                'dateModified' => !empty($propThread['updated_at']) ? $propThread['updated_at'] : null,
                'keywords' => !empty($propThread['topic']) ? $propThread['topic'] : null,
                'mainEntityOfPage' => [
                    '@type' => 'WebPage',
                    '@id' => $canonicalUrl,
                ],
            ]);
        } elseif ($component === 'About') {
            $graph[] = [
                '@type' => 'ProfilePage',
                'name' => $title,
                'url' => $canonicalUrl,
                'description' => $description,
                'mainEntity' => ['@id' => $siteUrl . '/#person'],
            ];
        } elseif ($component === 'Contact') {
            $graph[] = [
                '@type' => 'ContactPage',
                'name' => $title,
                'url' => $canonicalUrl,
                'description' => $description,
                'mainEntity' => ['@id' => $siteUrl . '/#person'],
            ];
        } elseif ($component === 'ProjectDetail' && is_array($propProject) && !empty($propProject['title'])) {
            $keywords = array_values(array_unique(array_filter(array_merge(
                self::extractStringList($propProject['stack'] ?? []),
                self::extractStringList($propProject['tags'] ?? [])
            ))));

            $graph[] = array_filter([
                '@type' => 'CreativeWork',
                'name' => $propProject['title'],
                'description' => $propProject['subtitle'] ?: ($propProject['description'] ?? null),
                'url' => $canonicalUrl,
                'image' => $image ?: null,
                'author' => ['@id' => $siteUrl . '/#person'],
                'keywords' => !empty($keywords) ? implode(', ', $keywords) : null,
                'datePublished' => !empty($propProject['created_at']) ? $propProject['created_at'] : null,
                'dateModified' => !empty($propProject['updated_at']) ? $propProject['updated_at'] : null,
            ]);
        }

        $noscriptProjects = [];
        $noscriptThreads = [];
        if (!$isPrivateRoute) {
            $noscriptProjects = Project::where('is_hidden', false)
                ->orderBy('order')
                ->take(10)
                ->get(['slug', 'title', 'subtitle'])
                ->toArray();

            $noscriptThreads = Thread::roots()
                ->published()
                ->orderByDesc('published_at')
                ->take(10)
                ->get(['slug', 'title', 'body'])
                ->toArray();
        }

        return [
            'siteName' => $siteName,
            'siteRole' => $siteRole,
            'siteBio' => $siteBio,
            'title' => $title,
            'description' => $description,
            'canonicalUrl' => $canonicalUrl,
            'ogType' => $ogType,
            'image' => $image,
            'imageAlt' => $imageAlt,
            'isPrivateRoute' => $isPrivateRoute,
            'jsonLd' => json_encode([
                '@context' => 'https://schema.org',
                '@graph' => $graph,
            ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE),
            'noscriptProjects' => $noscriptProjects,
            'noscriptThreads' => $noscriptThreads,
            'noscriptThreadDetail' => ($component === 'ThreadDetail' && is_array($propThread)) ? $propThread : null,
        ];
    }

    public function buildSitemapXml(): string
    {
        $baseUrl = app()->bound('request') && app('request')
            ? rtrim(url('/'), '/')
            : rtrim((string) config('app.url'), '/');
        $latestProjectUpdate = Project::where('is_hidden', false)->max('updated_at');
        $latestThreadUpdate = Thread::roots()->published()->max('updated_at');
        $defaultLastmod = $latestProjectUpdate
            ? Carbon::parse($latestProjectUpdate)->toAtomString()
            : now()->toAtomString();
        $threadsLastmod = $latestThreadUpdate
            ? Carbon::parse($latestThreadUpdate)->toAtomString()
            : $defaultLastmod;

        $identity = SiteSetting::get('identity', []);
        $siteName = !empty($identity['fullName']) ? trim((string) $identity['fullName']) : 'Andera Singgih';
        $profileImage = !empty($identity['avatar']) && is_string($identity['avatar'])
            ? self::absoluteUrl(trim($identity['avatar']), $baseUrl)
            : (file_exists(public_path('images/anderas-portrait.jpg')) ? $baseUrl . '/images/anderas-portrait.jpg' : null);

        $urls = [
            [
                'loc' => $baseUrl . '/',
                'lastmod' => $defaultLastmod,
                'changefreq' => 'weekly',
                'priority' => '1.0',
                'image' => $profileImage,
                'imageTitle' => $siteName . ' Pratama — Software Engineer & Fullstack Developer',
            ],
            ['loc' => $baseUrl . '/projects', 'lastmod' => $defaultLastmod, 'changefreq' => 'weekly', 'priority' => '0.9'],
            ['loc' => $baseUrl . '/stream', 'lastmod' => $threadsLastmod, 'changefreq' => 'daily', 'priority' => '0.9'],
            [
                'loc' => $baseUrl . '/about',
                'lastmod' => $defaultLastmod,
                'changefreq' => 'monthly',
                'priority' => '0.8',
                'image' => $profileImage,
                'imageTitle' => 'About ' . $siteName . ' Pratama',
            ],
            ['loc' => $baseUrl . '/contact', 'lastmod' => $defaultLastmod, 'changefreq' => 'monthly', 'priority' => '0.7'],
        ];

        $projects = Project::where('is_hidden', false)
            ->orderBy('order')
            ->get(['slug', 'title', 'cover_image', 'updated_at']);

        foreach ($projects as $project) {
            $imageUrl = null;
            if (!empty($project->cover_image) && !self::isVideo($project->cover_image)) {
                $imageUrl = self::absoluteUrl($project->cover_image, $baseUrl);
            }
            $urls[] = [
                'loc' => $baseUrl . '/projects/' . rawurlencode($project->slug),
                'lastmod' => ($project->updated_at ?? now())->toAtomString(),
                'changefreq' => 'monthly',
                'priority' => '0.8',
                'image' => $imageUrl,
                'imageTitle' => $project->title,
            ];
        }

        $threads = Thread::roots()
            ->published()
            ->whereNotNull('slug')
            ->with(['replies' => fn ($q) => $q->where('is_hidden', false)->orderBy('created_at')])
            ->orderByDesc('published_at')
            ->get(['id', 'slug', 'title', 'body', 'media', 'updated_at']);

        foreach ($threads as $thread) {
            $defaultImgTitle = $thread->title ?: self::truncate($thread->body, 70);
            $images = [];
            $allMedia = is_array($thread->media) ? $thread->media : [];
            foreach ($thread->replies as $reply) {
                if (is_array($reply->media)) {
                    $allMedia = array_merge($allMedia, $reply->media);
                }
            }
            foreach ($allMedia as $mediaItem) {
                if (is_array($mediaItem) && !empty($mediaItem['url']) && is_string($mediaItem['url']) && !self::isVideo($mediaItem['url'])) {
                    $images[] = [
                        'loc' => self::absoluteUrl($mediaItem['url'], $baseUrl),
                        'title' => !empty($mediaItem['alt']) && is_string($mediaItem['alt']) ? $mediaItem['alt'] : $defaultImgTitle,
                    ];
                }
            }

            $urls[] = [
                'loc' => $baseUrl . '/stream/' . rawurlencode($thread->slug),
                'lastmod' => ($thread->updated_at ?? now())->toAtomString(),
                'changefreq' => 'weekly',
                'priority' => '0.8',
                'images' => $images,
            ];
        }

        $xml = '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">' . "\n";

        foreach ($urls as $item) {
            $loc = htmlspecialchars($item['loc'], ENT_XML1, 'UTF-8');
            $lastmod = htmlspecialchars($item['lastmod'], ENT_XML1, 'UTF-8');
            $xml .= "    <url>\n";
            $xml .= "        <loc>{$loc}</loc>\n";
            $xml .= "        <lastmod>{$lastmod}</lastmod>\n";
            $xml .= "        <changefreq>{$item['changefreq']}</changefreq>\n";
            $xml .= "        <priority>{$item['priority']}</priority>\n";
            if (!empty($item['image'])) {
                $imgLoc = htmlspecialchars($item['image'], ENT_XML1, 'UTF-8');
                $imgTitle = htmlspecialchars($item['imageTitle'] ?? '', ENT_XML1, 'UTF-8');
                $xml .= "        <image:image>\n";
                $xml .= "            <image:loc>{$imgLoc}</image:loc>\n";
                if ($imgTitle !== '') {
                    $xml .= "            <image:title>{$imgTitle}</image:title>\n";
                }
                $xml .= "        </image:image>\n";
            }
            if (!empty($item['images']) && is_array($item['images'])) {
                foreach ($item['images'] as $img) {
                    $imgLoc = htmlspecialchars($img['loc'], ENT_XML1, 'UTF-8');
                    $imgTitle = htmlspecialchars($img['title'] ?? '', ENT_XML1, 'UTF-8');
                    $xml .= "        <image:image>\n";
                    $xml .= "            <image:loc>{$imgLoc}</image:loc>\n";
                    if ($imgTitle !== '') {
                        $xml .= "            <image:title>{$imgTitle}</image:title>\n";
                    }
                    $xml .= "        </image:image>\n";
                }
            }
            $xml .= "    </url>\n";
        }

        $xml .= '</urlset>' . "\n";

        return $xml;
    }

    public function syncStaticSitemap(): void
    {
        try {
            $xml = $this->buildSitemapXml();
            $targets = [public_path('sitemap.xml')];

            $siblingPublicHtml = dirname(base_path()) . '/public_html';
            if (is_dir($siblingPublicHtml) && realpath($siblingPublicHtml) !== realpath(public_path())) {
                $targets[] = $siblingPublicHtml . '/sitemap.xml';
            }

            foreach ($targets as $target) {
                @file_put_contents($target, $xml);
            }
        } catch (\Throwable) {
        }
    }

    public function buildLlmsTxt(): string
    {
        $baseUrl = rtrim(url('/'), '/');
        $identity = SiteSetting::get('identity', []);
        $aboutContent = SiteSetting::get('about_content', []);
        $capabilities = SiteSetting::get('capabilities', []);

        $name = !empty($identity['fullName']) ? trim((string) $identity['fullName']) : 'Andera Singgih';
        $role = !empty($identity['roleTitle']) ? trim((string) $identity['roleTitle']) : 'Software Engineer & Fullstack Developer';
        $bio = !empty($identity['bio']) ? trim((string) $identity['bio']) : '';
        $location = !empty($identity['location']) ? trim((string) $identity['location']) : '';

        $lines = [
            '# ' . $name . ' (Andera Singgih Pratama)',
            '',
            '> ' . $role . ($location ? ' (' . $location . ')' : ''),
            '',
            'Also known as: Andera Singgih Pratama, Andera Singgih, Andera Pratama, anderasinggih',
            '',
        ];

        if ($bio) {
            $lines[] = $bio;
            $lines[] = '';
        }

        $lines[] = '## Core Pages';
        $lines[] = '- Home: ' . $baseUrl . '/';
        $lines[] = '- Projects Archive: ' . $baseUrl . '/projects';
        $lines[] = '- Stream & Notes: ' . $baseUrl . '/stream';
        $lines[] = '- About & Experience: ' . $baseUrl . '/about';
        $lines[] = '- Contact: ' . $baseUrl . '/contact';
        $lines[] = '- Sitemap: ' . $baseUrl . '/sitemap.xml';
        $lines[] = '';

        $projects = Project::where('is_hidden', false)
            ->orderBy('order')
            ->get(['slug', 'title', 'subtitle', 'stack']);

        if ($projects->isNotEmpty()) {
            $lines[] = '## Selected Case Studies';
            foreach ($projects as $project) {
                $stackNames = array_slice(self::extractStringList($project->stack ?? []), 0, 5);
                $stack = !empty($stackNames) ? ' [' . implode(', ', $stackNames) . ']' : '';
                $sub = $project->subtitle ? ' — ' . trim($project->subtitle) : '';
                $lines[] = '- [' . $project->title . '](' . $baseUrl . '/projects/' . rawurlencode($project->slug) . ')' . $sub . $stack;
            }
            $lines[] = '';
        }

        $threads = Thread::roots()
            ->published()
            ->whereNotNull('slug')
            ->orderByDesc('published_at')
            ->take(20)
            ->get(['slug', 'title', 'body', 'topic']);

        if ($threads->isNotEmpty()) {
            $lines[] = '## Recent Stream Posts';
            foreach ($threads as $thread) {
                $label = $thread->title ?: self::truncate($thread->body, 90);
                $topicPart = $thread->topic ? ' [' . $thread->topic . ']' : '';
                $lines[] = '- [' . $label . '](' . $baseUrl . '/stream/' . rawurlencode($thread->slug) . ')' . $topicPart;
            }
            $lines[] = '';
        }

        $skills = self::collectSkills($aboutContent, $capabilities);
        if (!empty($skills)) {
            $lines[] = '## Technical Competencies';
            $lines[] = implode(', ', $skills);
            $lines[] = '';
        }

        $socials = is_array($identity['socials'] ?? null) ? $identity['socials'] : [];
        $validSocials = array_filter($socials, fn ($url) => is_string($url) && str_starts_with(trim($url), 'http'));
        if (!empty($validSocials)) {
            $lines[] = '## Verified Profiles';
            foreach ($validSocials as $platform => $url) {
                $lines[] = '- ' . ucfirst((string) $platform) . ': ' . trim((string) $url);
            }
            $lines[] = '';
        }

        return implode("\n", $lines);
    }

    private static function collectSkills(array $aboutContent, array $capabilities): array
    {
        $skills = [];
        if (!empty($aboutContent['competencies']) && is_array($aboutContent['competencies'])) {
            foreach ($aboutContent['competencies'] as $item) {
                if (is_string($item) && trim($item) !== '') {
                    $skills[] = trim($item);
                }
            }
        }
        if (is_array($capabilities)) {
            foreach ($capabilities as $cap) {
                if (!empty($cap['title']) && is_string($cap['title'])) {
                    $skills[] = trim($cap['title']);
                }
                if (!empty($cap['tags']) && is_array($cap['tags'])) {
                    foreach ($cap['tags'] as $tag) {
                        if (is_string($tag) && trim($tag) !== '') {
                            $skills[] = trim($tag);
                        }
                    }
                }
            }
        }
        return array_values(array_unique($skills));
    }

    private static function extractStringList($items): array
    {
        if (!is_array($items)) {
            return [];
        }
        $result = [];
        foreach ($items as $item) {
            if (is_string($item) && trim($item) !== '') {
                $result[] = trim($item);
            } elseif (is_array($item)) {
                $val = $item['name'] ?? ($item['label'] ?? ($item['title'] ?? null));
                if (is_string($val) && trim($val) !== '') {
                    $result[] = trim($val);
                }
            }
        }
        return $result;
    }

    private static function collectThreadImages(array $thread, string $siteUrl): array
    {
        $items = is_array($thread['media'] ?? null) ? $thread['media'] : [];
        if (!empty($thread['replies']) && is_array($thread['replies'])) {
            foreach ($thread['replies'] as $reply) {
                if (is_array($reply['media'] ?? null)) {
                    $items = array_merge($items, $reply['media']);
                }
            }
        }
        $images = [];
        foreach ($items as $item) {
            if (is_array($item) && !empty($item['url']) && is_string($item['url']) && !self::isVideo($item['url'])) {
                $images[] = [
                    'url' => self::absoluteUrl($item['url'], $siteUrl),
                    'alt' => is_string($item['alt'] ?? null) ? trim($item['alt']) : '',
                ];
            }
        }
        return $images;
    }

    private static function truncate(string $text, int $limit): string
    {
        $clean = preg_replace('/\s+/', ' ', trim($text));
        if (mb_strlen($clean) <= $limit) {
            return $clean;
        }
        return rtrim(Str::limit($clean, $limit - 1, ''), ' .,;:') . '.';
    }

    private static function isVideo(string $path): bool
    {
        return (bool) preg_match('/\.(mp4|webm|mov|ogg|m4v)(\?.*)?$/i', $path);
    }

    private static function absoluteUrl(string $path, string $siteUrl): string
    {
        if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://')) {
            return $path;
        }
        return $siteUrl . '/' . ltrim($path, '/');
    }
}
