<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    use HasFactory;

    protected $table = 'myntracategory';
    protected $fillable = [
        'title',
        'slug',
    ];
    public function subcategories()
    {
        return $this->hasMany(SubCategory::class, 'category_id');
    }
    public function menus()
    {
        return $this->hasMany(SubCategoryMenu::class, 'category_id');
    }
}
