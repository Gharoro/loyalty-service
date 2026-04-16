<?php

use App\Http\Controllers\Api\V1\Admin\AdminAchievementController;
use App\Http\Controllers\Api\V1\PurchaseController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->middleware('require.userid')->group(function () {
    Route::post('purchase', [PurchaseController::class, 'store']);
    Route::get('users/{user}/achievements', [\App\Http\Controllers\Api\V1\UserController::class, 'achievements']);
});

Route::prefix('v1')->group(function () {
    Route::middleware('role:admin')->group(function () {
        Route::get('/admin/users/achievements', [AdminAchievementController::class, 'index']);
    });
});