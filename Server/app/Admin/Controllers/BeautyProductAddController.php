<?php

namespace App\Admin\Controllers;


use App\Models\BeautyProductAdd;
use App\Models\SubCategoryMenu;
use Encore\Admin\Controllers\AdminController;
use Encore\Admin\Form;
use Encore\Admin\Grid;
use Encore\Admin\Show;
use Illuminate\Support\Facades\Storage;

class BeautyProductAddController extends AdminController
{
    protected $title = 'Beauty Products';

    protected function grid()
    {
        $grid = new Grid(new BeautyProductAdd());
        $grid->column('id', __('ID'))->sortable();
        $grid->column('image', 'Image')->display(function ($image) {
            if (!$image) return '';
            return Storage::disk('admin')->url($image);
        })->image('', 100, 100);
        // $grid->column('image', __('Image'))->display(function ($image) {
        //     return "<img src='{$image}' style='height: 50px; width: auto;' />";
        // });
        $grid->column('name', __('Name'))->sortable();
        $grid->column('menu_title', __('Sub menu'))->sortable();
        $grid->column('price', __('Price'))->display(function ($price) {
            return '₹' . number_format($price, 2);
        });
        $grid->column('old_price', __('Old Price'))->display(function ($oldPrice) {
            return $oldPrice ? '₹' . number_format($oldPrice, 2) : '-';
        });
        $grid->column('rating', __('Rating'))->display(function ($rating) {
            return "<span class='label label-warning'>{$rating} ⭐</span>";
        });
        $grid->column('reviews', __('Reviews'));
        $grid->column('is_active', __('Active'))->bool();
        $grid->column('created_at', __('Created at'))->sortable();

        $grid->filter(function ($filter) {
            $filter->like('name', 'Product Name');
            $filter->equal('sub_category_menu_id', 'Sub Category Menu')->select(SubCategoryMenu::all()->pluck('title', 'id'));
            $filter->between('price', 'Price Range');
            $filter->equal('is_active', 'Active')->select([0 => 'No', 1 => 'Yes']);
        });

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(BeautyProductAdd::findOrFail($id));

        $show->field('id', __('ID'));

        // $show->field('image', __('Image'))->image();
        $show->field('image', 'Image')->as(function ($image) {
            if (!$image) return '';
            $url = Storage::disk('admin')->url($image);
            return "<img src='{$url}' width='200'>";
        })->unescape();
        $show->field('menu_title', __('Sub menu'));
        $show->field('name', __('Name'));
        $show->field('description', __('Description'));
        $show->field('price', __('Price'))->as(function ($price) {
            return '₹' . number_format($price, 2);
        });
        $show->field('old_price', __('Old Price'))->as(function ($oldPrice) {
            return $oldPrice ? '₹' . number_format($oldPrice, 2) : '-';
        });
       
        $show->field('rating', __('Rating'))->as(function ($rating) {
            return $rating . ' ⭐';
        });
        $show->field('reviews', __('Reviews'));
        $show->field('is_active', __('Active'))->as(function ($active) {
            return $active ? 'Yes' : 'No';
        });
        $show->field('created_at', __('Created at'));
        $show->field('updated_at', __('Updated at'));

        return $show;
    }

    protected function form()
    {
        $form = new Form(new BeautyProductAdd());

        // Get subcategory menus with their hierarchy for better organization
        // $subCategoryMenus = SubCategoryMenu::with('subcategory.category')
        //     ->get()
        //     ->mapWithKeys(function ($menu) {
        //         $categoryName = $menu->subcategory->category->title ?? 'Unknown';
        //         $subCategoryName = $menu->subcategory->title ?? 'Unknown';
        //         $label = "{$categoryName} > {$subCategoryName} > {$menu->title}";
        //         return [$menu->title => $label]; // Store title as key instead of ID
        //     });

        // $form->select('title', __('Sub Category Menu')) // Change field name accordingly
        //     ->options($subCategoryMenus)
        //     ->rules('required')
        //     ->help('Select the subcategory menu for this product');

        $form->select('menu_title', __('Sub menu'))
            ->options(SubCategoryMenu::all()->pluck('title', 'title'))
            ->rules('required');
        $form->text('name', __('Product Name'))->rules('required');
        $form->textarea('description', __('Description'))->rules('required')->rows(3);

        $form->decimal('price', __('Current Price'))->rules('required|numeric|min:0')
            ->help('Selling price of the product');
        $form->decimal('old_price', __('Old Price'))->help('Original price before discount (leave empty if no discount)');

        $form->decimal('rating', __('Rating'))
            ->default(0)
            ->rules('numeric|min:0|max:5')
            ->help('Product rating from 0 to 5');

        $form->text('reviews', __('Reviews'))
            ->help('Number of reviews (e.g., 65.5k, 1.2k, 500)');

        $form->image('image', __('Product Image'))
            ->rules('required')
            // ->move('beauty_products')
            ->removable()
            ->help('Upload product image - recommended size: 300x300px')
            ->uniqueName();

        $form->switch('is_active', __('Active'))->default(true);

        // Display discount percentage calculation
      

        return $form;
    }
}
