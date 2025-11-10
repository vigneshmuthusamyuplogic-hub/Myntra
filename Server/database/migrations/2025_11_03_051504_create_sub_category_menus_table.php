<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('myntrasubcategorymenu', function (Blueprint $table) {
            $table->id();
            $table->foreignId('subcategory_id')->constrained('myntrasubcategory')->onDelete('cascade');
            $table->string('title');
            $table->string('slug')->unique();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('myntrasubcategorymenu');
    }
};
