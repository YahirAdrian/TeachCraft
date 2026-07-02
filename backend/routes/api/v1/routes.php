<?php

use Illuminate\Support\Facades\Route;

Route::middleware('throttle:api')->get('/health', function () {
    return response()->json(['status' => 'ok']);
});

require __DIR__.'/auth.php';
require __DIR__.'/users.php';
require __DIR__.'/courses.php';
require __DIR__.'/templates.php';
require __DIR__.'/worksheet-generations.php';
