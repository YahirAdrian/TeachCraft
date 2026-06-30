<?php

namespace App\Models;

use Database\Factories\CourseFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Course extends Model
{
    /** @use HasFactory<CourseFactory> */
    use HasFactory;

    protected $fillable = [
        'user_id',
        'name',
        'description',
        'edu_level',
        'cefr_level',
        'n_students',
        'age_min',
        'age_max',
        'tech_first',
        'print_save',
    ];

    protected function casts(): array
    {
        return [
            'tech_first' => 'boolean',
            'print_save' => 'boolean',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function worksheetGenerations(): HasMany
    {
        return $this->hasMany(WorksheetGeneration::class);
    }
}
