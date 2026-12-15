<?php

namespace App\Http\Controllers;

use App\Services\IndexingService;
use App\Services\PortfolioService;
use App\Services\SeoService;
use Illuminate\Http\Response as HttpResponse;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioController extends Controller
{
    public function __construct(
        private readonly PortfolioService $portfolioService,
        private readonly SeoService $seoService,
        private readonly IndexingService $indexingService
    ) {}

    public function index(): Response
    {
        return Inertia::render('Welcome', $this->portfolioService->getHomeData());
    }

    public function projects(): Response
    {
        return Inertia::render('Projects', $this->portfolioService->getProjectsData());
    }

    public function projectDetail(string $slug): Response
    {
        return Inertia::render('ProjectDetail', $this->portfolioService->getProjectDetail($slug));
    }

    public function about(): Response
    {
        return Inertia::render('About', $this->portfolioService->getAboutData());
    }

    public function contact(): Response
    {
        return Inertia::render('Contact', $this->portfolioService->getContactData());
    }

    public function sitemap(): HttpResponse
    {
        return response($this->seoService->buildSitemapXml(), 200, [
            'Content-Type' => 'application/xml; charset=UTF-8',
            'Cache-Control' => 'public, max-age=300',
        ]);
    }

    public function llms(): HttpResponse
    {
        return response($this->seoService->buildLlmsTxt(), 200, [
            'Content-Type' => 'text/plain; charset=UTF-8',
            'Cache-Control' => 'public, max-age=300',
        ]);
    }

    public function streamFeed(): HttpResponse
    {
        return response($this->indexingService->buildStreamRssXml(), 200, [
            'Content-Type' => 'application/rss+xml; charset=UTF-8',
            'Cache-Control' => 'public, max-age=300',
        ]);
    }

    public function indexNowKey(): HttpResponse
    {
        return response($this->indexingService->getIndexNowKey(), 200, [
            'Content-Type' => 'text/plain; charset=UTF-8',
            'Cache-Control' => 'public, max-age=86400',
        ]);
    }
}
