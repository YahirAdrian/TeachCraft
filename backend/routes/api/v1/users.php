<?php

use App\Http\Controllers\Api\V1\UserController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth:sanctum', 'can:viewAny,App\Models\User'])
    ->get('/users', [UserController::class, 'index']);
