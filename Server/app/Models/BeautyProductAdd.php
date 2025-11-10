<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BeautyProductAdd extends Model
{
    use HasFactory;

    protected $table = 'beauty_products';

    protected $fillable = [
        'menu_title',
        'name',
        'description',
        'price',
        'old_price',
        'rating',
        'reviews',
        'image',
        'is_active',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'old_price' => 'decimal:2',
        'rating' => 'decimal:1',
        'is_active' => 'boolean',
    ];

    public function subCategoryMenu()
    {
        return $this->belongsTo(SubCategoryMenu::class, 'sub_category_menu_id');
    }


    public function getDiscountPercentageAttribute()
    {
        if ($this->old_price && $this->old_price > $this->price) {
            return round((($this->old_price - $this->price) / $this->old_price) * 100);
        }
        return 0;
    }

    public function getFormattedPriceAttribute()
    {
        return '₹' . number_format($this->price, 2);
    }

    public function getFormattedOldPriceAttribute()
    {
        return $this->old_price ? '₹' . number_format($this->old_price, 2) : null;
    }
}