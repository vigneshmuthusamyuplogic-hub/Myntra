<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    /**
     * Return all categories as JSON.
     */
    public function index()
    {
        // Get all categories from the database
        $categories = Category::all();

        // Return as JSON response
        return response()->json($categories);
    }
}
