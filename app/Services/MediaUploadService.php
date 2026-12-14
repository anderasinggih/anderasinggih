<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;

class MediaUploadService
{
    public function uploadFile(UploadedFile $file): array
    {
        $extension = strtolower($file->getClientOriginalExtension() ?: 'jpg');
        $isVideo = in_array($extension, ['mp4', 'webm', 'mov', 'ogg', 'm4v']);
        $safeName = preg_replace('/[^a-zA-Z0-9_\-]/', '', pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME));
        $safeName = substr($safeName, 0, 30);
        $fileName = ($safeName ? $safeName . '-' : '') . Str::lower(Str::random(12)) . '.' . $extension;

        $destinationDir = public_path('uploads');
        if (!is_dir($destinationDir)) {
            mkdir($destinationDir, 0755, true);
        }

        $file->move($destinationDir, $fileName);

        return [
            'success' => true,
            'url' => '/uploads/' . $fileName,
            'fileName' => $fileName,
            'originalName' => $file->getClientOriginalName(),
            'type' => $isVideo ? 'video' : 'image',
            'size' => filesize($destinationDir . '/' . $fileName),
        ];
    }

    public function saveBase64Image(?string $data, string $prefix = 'asset'): ?string
    {
        if (!$data || !str_starts_with($data, 'data:image/')) {
            return $data;
        }

        if (!preg_match('/^data:image\/(\w+);base64,/', $data, $type)) {
            return $data;
        }

        $extension = strtolower($type[1]);
        if ($extension === 'jpeg') {
            $extension = 'jpg';
        }

        $base64Data = substr($data, strpos($data, ',') + 1);
        $decoded = base64_decode($base64Data);
        if ($decoded === false) {
            return $data;
        }

        $destinationDir = public_path('uploads');
        if (!is_dir($destinationDir)) {
            mkdir($destinationDir, 0755, true);
        }

        $fileName = $prefix . '-' . Str::lower(Str::random(16)) . '.' . $extension;
        file_put_contents($destinationDir . '/' . $fileName, $decoded);

        return '/uploads/' . $fileName;
    }

    public function normalizeMediaItems(array $items, string $prefix = 'media'): array
    {
        $normalized = [];
        foreach ($items as $item) {
            if (!is_array($item) || empty($item['url']) || !is_string($item['url'])) {
                continue;
            }
            $url = str_starts_with($item['url'], 'data:image/')
                ? $this->saveBase64Image($item['url'], $prefix)
                : trim($item['url']);
            if (!$url) {
                continue;
            }
            $item['url'] = $url;
            $normalized[] = $item;
        }
        return $normalized;
    }
}
