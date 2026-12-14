<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Thread extends Model
{
    protected $fillable = [
        'parent_id',
        'slug',
        'title',
        'body',
        'media',
        'topic',
        'is_pinned',
        'is_hidden',
        'published_at',
    ];

    protected $casts = [
        'parent_id' => 'integer',
        'media' => 'array',
        'is_pinned' => 'boolean',
        'is_hidden' => 'boolean',
        'published_at' => 'datetime',
    ];

    public function parent(): BelongsTo
    {
        return $this->belongsTo(self::class, 'parent_id');
    }

    public function replies(): HasMany
    {
        return $this->hasMany(self::class, 'parent_id')->orderBy('created_at');
    }

    public function scopeRoots(Builder $query): Builder
    {
        return $query->whereNull('parent_id');
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('is_hidden', false);
    }

    public function toFrontendArray(bool $includeReplies = false): array
    {
        $data = [
            'id' => $this->id,
            'parent_id' => $this->parent_id,
            'slug' => $this->slug,
            'title' => $this->title ?? '',
            'body' => $this->body,
            'media' => $this->media ?? [],
            'topic' => $this->topic ?? '',
            'is_pinned' => (bool) $this->is_pinned,
            'is_hidden' => (bool) $this->is_hidden,
            'published_at' => ($this->published_at ?? $this->created_at)?->toIso8601String(),
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
            'replies_count' => $this->replies_count ?? ($this->relationLoaded('replies') ? $this->replies->count() : 0),
        ];

        if ($includeReplies) {
            $replies = $this->relationLoaded('replies')
                ? $this->replies
                : $this->replies()->where('is_hidden', false)->get();

            $data['replies'] = $replies
                ->map(fn (self $reply) => $reply->toFrontendArray(false))
                ->values()
                ->all();
        }

        return $data;
    }
}
