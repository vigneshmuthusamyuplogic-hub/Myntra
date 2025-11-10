<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BeautyProduct;
use App\Models\BeautyProductAdd;
use App\Models\SubCategoryMenu;
use Illuminate\Http\Request;

class BeautyProductController extends Controller
{
    public function index()
    {
        return response()->json(BeautyProductAdd::all());
    }
}
