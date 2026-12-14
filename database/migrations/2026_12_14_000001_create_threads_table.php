<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('threads', function (Blueprint $table) {
            $table->id();
            $table->foreignId('parent_id')->nullable()->constrained('threads')->cascadeOnDelete();
            $table->string('slug', 160)->nullable()->unique();
            $table->string('title', 160)->nullable();
            $table->text('body');
            $table->json('media')->nullable();
            $table->string('topic', 48)->nullable()->index();
            $table->boolean('is_pinned')->default(false)->index();
            $table->boolean('is_hidden')->default(false)->index();
            $table->timestamp('published_at')->nullable()->index();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('threads');
    }
};
