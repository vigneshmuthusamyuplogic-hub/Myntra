<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SubCategory;
use Illuminate\Http\Request;

class SubCategoryController extends Controller
{
    //
    public function index()
    {
        // Get all categories from the database
        $subcategory = SubCategory::all();

        // Return as JSON response
        return response()->json($subcategory);
    }
}
