<?php

use Illuminate\Routing\Router;

Admin::routes();

Route::group([
    'prefix'        => config('admin.route.prefix'),
    'namespace'     => config('admin.route.namespace'),
    'middleware'    => config('admin.route.middleware'),
    'as'            => config('admin.route.prefix') . '.',
], function (Router $router) {

    $router->get('/', 'HomeController@index')->name('home');
    $router->resource('category', CategoryController::class);
    $router->resource('subcategory', SubCategoryController::class);
    $router->resource('subcategorymenus', SubCategoryMenuController::class);
    $router->resource('beautyproducts', BeautyProductAddController::class);
});
