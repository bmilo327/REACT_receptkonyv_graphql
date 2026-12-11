<?php

use App\Http\Controllers\KategoriakController;
use App\Http\Controllers\ReceptekController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/kategoriak', [KategoriakController::class, 'index']);
Route::get('/receptek', [ReceptekController::class, 'index']);

Route::get('/receptek/kategoria/{kat_id}', [ReceptekController::class, 'szures'])->whereNumber('kat_id');
Route::post('/receptek', [ReceptekController::class, 'store']);
Route::delete('/receptek/{id}', [ReceptekController::class, 'destroy']);