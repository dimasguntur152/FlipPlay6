<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\AuthController;

Route::prefix('auth')->group(function () {
    Route::post('register', [AuthController::class, 'register']);
    Route::post('login', [AuthController::class, 'login']);
});

Route::apiResource('media', MediaController::class)->only(['index', 'show']);

Route::middleware('auth:api')->group(function () {
    Route::prefix('auth')->group(function () {
        Route::get('me', [AuthController::class, 'me']);
        Route::post('logout', [AuthController::class, 'logout']);
    });

    Route::middleware('role:creator')->group(function () {
        Route::apiResource('media', MediaController::class)->except(['index', 'show']);
        Route::post('media/{id}/add-to-collection', [MediaController::class, 'addToCollection']);
        Route::post('media/{id}/remove-from-collection', [MediaController::class, 'removeFromCollection']);
    });
});
