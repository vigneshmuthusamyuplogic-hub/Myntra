<?php

use App\Http\Controllers\Api\BeautyProductController ;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\SubCategoryController;
use App\Http\Controllers\Api\SubCategoryMenuController;
use App\Models\BeautyProduct;
use App\Models\SubCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
Route::get('/category', [CategoryController::class, 'index']);
Route::get('/subcategory', [SubCategoryController::class, 'index']);
Route::get('/subcategorymenu', [SubCategoryMenuController::class, 'index']);
Route::get('/beautyproducts', [BeautyProductController::class, 'index']);


