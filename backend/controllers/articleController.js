const mongoose = require("mongoose");
const newsModel = require("../models/News");
const categoryModel = require("../models/Category");
const userModel = require("../models/User");
const commentModel = require("../models/Comment");
const fs = require("fs");
const path = require("path");
const createError = require("../utils/error-message");
const { validationResult } = require('express-validator');

const allNews = async (req, res, next) => {
    try{
        let articles;
        if(req.role === "admin"){
            articles = await newsModel.find()
                .populate("category", "name")
                .populate("author", "fullname")
                .lean();
        } else{
            articles = await newsModel.find({ author: req.id })
                .populate("category", "name")
                .populate("author", "fullname")
                .lean();
        }

        return res.status(200).json({
            success: true, 
            message: "Articles fetched successfully!",
            data: articles
        })
    } catch(error){
        return next(error);
    }
}

const addNewsPage = async (req, res, next) => {
    // IT WILL OPEN THE ADD ARTICLE FORM 
    try{
        const categories = await categoryModel.find().lean();

        return res.status(200).json({
            success: true,
            message: "Category found!",
            data: categories
        })
    } catch (error) {
        return next(error);
    }
}

const addNews = async (req, res, next) => {
    try {
        const errors = validationResult(req); // If there is any error in the validation.
        if(!errors.isEmpty()){
            return res.status(400).json({
                success: false, 
                message: errors.array()
            });
        }

        const { title, content, category } = req.body;

        // Create Article
        const newArticle = new newsModel({
            title, 
            content, 
            category, 
            author: req.id, 
            image: req.file.filename
        });
        await newArticle.save();

        return res.status(201).json({
            success: true,
            message: "Article created successfully",
            data: newArticle
        });

    } catch (error) {
        return next(error);
    }
}

const updateNewsPage = async (req, res, next) => {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return next(createError("Invalid article ID!", 400));
        }

        const article = await newsModel.findById(id)
            .populate("category", "name")
            .populate("author", "fullname")
            .lean();

        if(!article){
            return next(createError("Article not found!", 404));
        }

        if(req.role == "author"){
            if(req.id.toString() !== article.author._id?.toString() && req.id.toString() !== article.author?.toString()){
                return next(createError("Article not found!", 404));
            }
        }

        const categories = await categoryModel.find().lean();

        return res.status(201).json({
            success: true,
            message: "Article found!",
            data: {
                article,
                categories
            }
        });

    } catch (error) {
        return next(error);
    }
}

const updateNews = async (req, res, next) => {
    try {
        const errors = validationResult(req); // If there is any error in the validation.
        if(!errors.isEmpty()){
            return res.status(400).json({
                success: false, 
                message: errors.array()
            });
        }

        const { title, content, category } = req.body;
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return next(createError("Invalid article ID!", 400));
        }

        // Create user
        const article = await newsModel.findById(id);
        if(!article){
            return next(createError("Article not found!", 404));
        }

        if(req.role == "author"){
            if(req.id.toString() !== article.author.toString()){
                return next(createError("Article not found!", 404));
            }
        }

        article.title = title;
        article.content = content; 
        article.category = category;
        if(req.file){
            const imagePath = path.join(__dirname, "../public/uploads", article.image);
            fs.unlinkSync(imagePath);
            article.image = req.file.filename;
        }
        await article.save();

        return res.status(200).json({
            success: true,
            message: "Article updated successfully",
            data: article
        });

    } catch (error) {
        return next(error);
    }
}

const deleteNews = async (req, res, next) => {
    try{
        const id = req.params.id;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return next(createError("Invalid article ID!", 400));
        }

        const article = await newsModel.findById(id);
        if(!article){
            return next(createError("Article not found!", 404));
        }

        if(req.role == "author"){
            if(req.id.toString() !== article.author.toString()){
                return next(createError("Article not found!", 404));
            }
        }

        const comment = await commentModel.findOne({ article: id });
        if(comment){
            return next(createError("Article has comments!", 400));
        }

        const imagePath = path.join(__dirname, "../public/uploads", article.image);
        fs.unlinkSync(imagePath);
        await article.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Article deleted successfully!",
            data: null
        });
    } catch(error){
        return next(error);
    }
}

module.exports = {
    allNews,
    addNewsPage,
    addNews,
    updateNewsPage,
    updateNews,
    deleteNews
}