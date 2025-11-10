<?php

namespace App\Admin\Controllers;

use App\Models\Category;
use App\Models\SubCategory;
use App\Models\SubCategoryMenu;
use Encore\Admin\Controllers\AdminController;
use Encore\Admin\Form;
use Encore\Admin\Grid;
use Encore\Admin\Show;

class SubCategoryMenuController extends AdminController
{
    protected $title = 'Sub Category Menu';

    protected function grid()
    {
        $grid = new Grid(new SubCategoryMenu());

        $grid->column('id', __('ID'))->sortable();
        $grid->column('subcategory.title', __('Sub Category'))->label();
        $grid->column('title', __('Title'));
        $grid->column('slug', __('Slug'));
        $grid->column('created_at', __('Created at'));
        $grid->column('updated_at', __('Updated at'));

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(SubCategoryMenu::findOrFail($id));

        $show->field('id', __('ID'));
        $show->subCategoryMenus('Menus', function ($menu) {
            $menu->resource('/admin/subcategorymenus');
            $menu->id();
            $menu->title();
            $menu->slug();
        });
        $show->field('subcategory.title', __('Sub Category'));
        $show->field('title', __('Title'));
        $show->field('slug', __('Slug'));
        $show->field('created_at', __('Created at'));
        $show->field('updated_at', __('Updated at'));

        return $show;
    }

    protected function form()
    {
        $form = new Form(new SubCategoryMenu());        
        $form->select('subcategory_id', __('Sub Category'))
            ->options(SubCategory::all()->pluck('title', 'id'))
            ->rules('required');

        $form->text('title', __('Title'))->rules('required');
        $form->text('slug', __('Slug'))->rules('required|unique:myntrasubcategorymenu,slug');

        return $form;
    }
}
