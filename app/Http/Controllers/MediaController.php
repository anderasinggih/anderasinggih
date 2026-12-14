<?php

namespace App\Http\Controllers;

use App\Services\MediaUploadService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MediaController extends Controller
{
    public function __construct(
        private readonly MediaUploadService $mediaUploadService
    ) {}

    public function upload(Request $request): JsonResponse
    {
        $request->validate([
            'file' => 'required|file|mimes:jpeg,png,jpg,webp,gif,svg,mp4,webm,mov,ogg,m4v|max:102400',
        ]);

        return response()->json(
            $this->mediaUploadService->uploadFile($request->file('file'))
        );
    }
}
