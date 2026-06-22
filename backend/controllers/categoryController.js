const mongoose = require("mongoose");
const categoryModel = require("../models/Category");
const createError = require("../utils/error-message");
const { validationResult } = require('express-validator');
const newsModel = require("../models/News");

const allCategory = async (req, res, next) => {
    try{
        const categories = await categoryModel.find().lean();

        return res.status(200).json({
            success: true, 
            message: "Category fetched successfully!",
            data: categories
        })
    } catch(error){
        return next(error);
    }
}

const addCategoryPage = async (req, res, next) => {
    // IT WILL OPEN THE ADD CATEGORY FORM 
}

const addCategory = async (req, res, next) => {
    try {
        const errors = validationResult(req); // If there is any error in the validation.
        if(!errors.isEmpty()){
            return res.status(400).json({
                success: false, 
                message: errors.array()
            });
        }

        const { name, description } = req.body;
        // Create Cateogry
        const newCategory = await categoryModel.create({
            name,
            description
        });

        return res.status(201).json({
            success: true,
            message: "Category created successfully",
            data: newCategory
        });

    } catch (error) {
        return next(error);
    }
}

const updateCategoryPage = async (req, res, next) => {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return next(createError("Invalid category ID!", 400));
        }

        const category = await categoryModel.findById(id);
        if(!category){
            return next(createError("Category not found!", 404));
        }

        return res.status(200).json({
            success: true,
            message: "Category found!",
            data: category
        });

    } catch (error) {
        return next(error);
    }
}

const updateCategory = async (req, res, next) => {
    try {
        const errors = validationResult(req); // If there is any error in the validation.
        if(!errors.isEmpty()){
            return res.status(400).json({
                success: false, 
                message: errors.array()
            });
        }

        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return next(createError("Invalid category ID!", 400));
        }

        const { name, description } = req.body;
        const category = await categoryModel.findById(id);
        if(!category){
            return next(createError("Category not found!", 404));
        }

        category.name = name;
        category.description = description;
        await category.save();

        return res.status(200).json({
            success: true,
            message: "Category updated successfully!",
            data: category
        });

    } catch (error) {
        return next(error);
    }
}

const deleteCategory = async (req, res, next) => {
    try{
        const id = req.params.id;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return next(createError("Invalid category ID!", 400));
        }

        const category = await categoryModel.findById(id);
        if(!category){
            return next(createError("Category not found!", 404));
        }

        const article = await newsModel.findOne({ category: id });
        if(article){
            return next(createError("Category has article!", 400));
        }

        await category.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Category deleted successfully!",
            data: null
        });
    } catch(error){
        return next(error);
    }
}


module.exports = {
    allCategory,
    addCategoryPage,
    addCategory,
    updateCategoryPage,
    updateCategory,
    deleteCategory
}
