<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = [
        'slug',
        'title',
        'subtitle',
        'description',
        'category_id',
        'category',
        'year',
        'client',
        'role',
        'impact',
        'cover_image',
        'video_url',
        'gallery',
        'tags',
        'stats',
        'overview',
        'challenges',
        'solutions',
        'stack',
        'live_url',
        'github_url',
        'is_featured',
        'is_hidden',
        'order',
    ];

    protected $casts = [
        'category_id' => 'integer',
        'gallery' => 'array',
        'tags' => 'array',
        'stats' => 'array',
        'overview' => 'array',
        'challenges' => 'array',
        'solutions' => 'array',
        'stack' => 'array',
        'is_featured' => 'boolean',
        'is_hidden' => 'boolean',
        'order' => 'integer',
    ];

    public function categoryRelation(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Category::class, 'category_id');
    }

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->slug,
            'slug' => $this->slug,
            'title' => $this->title,
            'subtitle' => $this->subtitle ?? '',
            'description' => $this->description ?? '',
            'category_id' => $this->category_id,
            'category' => $this->categoryRelation?->name ?? $this->category ?? 'Selected',
            'year' => $this->year ?? date('Y'),
            'client' => $this->client ?? '',
            'role' => $this->role ?? '',
            'impact' => $this->impact ?? '',
            'coverImage' => $this->cover_image ?? '',
            'cover_image' => $this->cover_image ?? '',
            'videoUrl' => $this->video_url,
            'video_url' => $this->video_url,
            'gallery' => $this->gallery ?? [],
            'tags' => $this->tags ?? [],
            'stats' => $this->stats ?? ['label' => 'Impact', 'value' => 'Production', 'sub' => 'Deployed'],
            'overview' => $this->overview ?? [],
            'challenges' => $this->challenges ?? [],
            'solutions' => $this->solutions ?? [],
            'stack' => $this->stack ?? [],
            'liveUrl' => $this->live_url,
            'live_url' => $this->live_url,
            'githubUrl' => $this->github_url,
            'github_url' => $this->github_url,
            'is_featured' => (bool) $this->is_featured,
            'is_hidden' => (bool) $this->is_hidden,
            'order' => (int) $this->order,
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
