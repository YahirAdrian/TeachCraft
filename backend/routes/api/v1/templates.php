<?php

use Illuminate\Support\Facades\Route;

Route::get('/templates', function () {
    return response()->json(['message' => 'Template list placeholder']);
});

Route::middleware('auth:sanctum')->group(function () {
    // Route::apiResource('templates', \App\Http\Controllers\Api\V1\TemplateController::class);
});
