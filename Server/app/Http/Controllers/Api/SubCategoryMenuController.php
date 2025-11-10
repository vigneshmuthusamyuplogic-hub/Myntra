<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SubCategoryMenu;
use Illuminate\Http\Request;

class SubCategoryMenuController extends Controller
{
    public function index()
    {return response()->json(SubCategoryMenu::all());
        
    }

    
}
