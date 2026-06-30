<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('courses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->mediumText('name');
            $table->mediumText('description')->nullable();
            $table->enum('edu_level', ['kinder', 'elementary', 'middle', 'high', 'college', 'other']);
            $table->enum('cefr_level', ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
            $table->tinyInteger('n_students')->unsigned()->nullable();
            $table->tinyInteger('age_min')->unsigned()->nullable();
            $table->tinyInteger('age_max')->unsigned()->nullable();
            $table->boolean('tech_first')->default(false);
            $table->boolean('print_save')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('courses');
    }
};
