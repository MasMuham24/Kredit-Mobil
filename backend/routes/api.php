<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\InstallmentController;
use App\Http\Controllers\ValidationController;
use App\Http\Controllers\ApplicationController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::post('/validation', [ValidationController::class, 'store']);
        Route::get('/validations', [ValidationController::class, 'index']);
        Route::get('/instalment_cars', [InstallmentController::class, 'index']);
        Route::get('/instalment_cars/{id}', [InstallmentController::class, 'show']);
        Route::post('/instalment_cars/{id}/apply', [InstallmentController::class, 'apply']);
        Route::post('/applications', [ApplicationController::class, 'store']);
        Route::get('/applications', [ApplicationController::class, 'index']);
    });
});
