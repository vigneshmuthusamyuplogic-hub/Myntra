<?php

namespace App\Admin\Controllers;

use App\Models\Category;
use App\Models\SubCategory;
use Encore\Admin\Controllers\AdminController;
use Encore\Admin\Form;
use Encore\Admin\Grid;
use Encore\Admin\Show;

class SubCategoryController extends AdminController
{
    protected $title = 'Sub Category';

    protected function grid()
    {
        $grid = new Grid(new SubCategory());

        $grid->column('id', __('ID'))->sortable();
        $grid->column('category.title', __('Category'))->label();
        $grid->column('title', __('Title'));
        $grid->column('slug', __('Slug'));
        $grid->column('created_at', __('Created at'));
        $grid->column('updated_at', __('Updated at'));

        return $grid;
    }

    protected function detail($id)
    {
        $show = new Show(SubCategory::findOrFail($id));

        $show->field('id', __('ID'));
        $show->field('category.title', __('Category'));
        $show->field('title', __('Title'));
        $show->field('slug', __('Slug'));
        $show->field('created_at', __('Created at'));
        $show->field('updated_at', __('Updated at'));

        return $show;
    }

    protected function form()
    {
        $form = new Form(new SubCategory());
        $form->select('category_id', __('Category'))
            ->options(Category::all()->pluck('title', 'id'))
            ->rules('required');

        $form->text('title', __('Title'))->rules('required');
        $form->text('slug', __('Slug'))->rules('required|unique:myntrasubcategory,slug');

        return $form;
    }
}
