<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Experience extends Model
{
    protected $fillable = [
        'role',
        'company',
        'period',
        'description',
        'tags',
        'order',
    ];

    protected $casts = [
        'tags' => 'array',
        'order' => 'integer',
    ];
}
