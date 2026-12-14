<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SiteSetting extends Model
{
    protected $fillable = [
        'key',
        'value',
    ];

    public static function get(string $key, mixed $default = null): mixed
    {
        $record = static::where('key', $key)->first();
        if (!$record || $record->value === null) {
            return $default;
        }

        $decoded = json_decode($record->value, true);
        if (json_last_error() === JSON_ERROR_NONE) {
            return $decoded;
        }

        return $record->value;
    }

    public static function set(string $key, mixed $value): void
    {
        $encoded = is_string($value) ? $value : json_encode($value, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        static::updateOrCreate(
            ['key' => $key],
            ['value' => $encoded]
        );
    }
}
