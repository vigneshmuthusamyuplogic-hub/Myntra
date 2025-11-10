<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SubCategory extends Model
{
    use HasFactory;

    protected $table = 'myntrasubcategory';

    protected $fillable = [
        'category_id',
        'title',
        'slug',
    ];

    public function category()
    {
        return $this->belongsTo(Category::class, 'category_id');
    }
    public function menus()
    {
        return $this->hasMany(SubCategoryMenu::class, 'subcategory_id');
    }
}
