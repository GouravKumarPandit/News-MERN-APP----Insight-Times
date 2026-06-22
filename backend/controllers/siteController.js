const mongoose = require("mongoose");
const newsModel = require("../models/News");
const categoryModel = require("../models/Category");
const userModel = require("../models/User");
const commentModel = require("../models/Comment");
const settingModel = require("../models/Settings");
const createError = require("../utils/error-message");
const getCommonData = require("../services/commonData");

const index = async (req, res, next) => {
    try{
        const news = await newsModel.find()
            .populate("category", {'name': 1, 'slug': 1})
            .populate("author", "fullname")
            .sort({ createdAt: -1 })
            .lean();

        const commonData = await getCommonData();

        return res.status(200).json({
            success: true,
            message: "News found!",
            data: {
                news,
                ...commonData
            }
        });
    } catch(error){
        return next(error);
    }
}

const articleByCategories = async (req, res, next) => {
    try{
        const category = await categoryModel.findOne({ slug: req.params.name });
        if(!category){
            return next(createError("Category not found!", 404));
        }

        const news = await newsModel.find({ category: category._id })
            .populate("category", {'name': 1, 'slug': 1})
            .populate("author", "fullname")
            .sort({ createdAt: -1 })
            .lean();

        const commonData = await getCommonData();

        return res.status(200).json({
            success: true,
            message: "News found!",
            data: {
                news,
                category,
                ...commonData
            }
        });
    } catch(error){
        return next(error);
    }
}

const singleArticle = async (req, res, next) => {
    try{
        const id = req.params.id; 
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return next(createError("Invalid article ID!", 400));
        }

        const singleNews = await newsModel.findById(id)
            .populate("category", {'name': 1, 'slug': 1})
            .populate("author", "fullname")
            .lean();

        if(!singleNews){
            return next(createError("News not found!", 404));
        }

        const comments = await commentModel.find({ 
                article: id, 
                status: 'approved' 
            }).sort("-createdAt").lean();

        const commonData = await getCommonData();

        return res.status(200).json({
            success: true,
            message: "News found!",
            data: {
                singleNews,
                comments,
                ...commonData
            }
        });
    } catch(error){
        return next(error);
    }
}

const search = async (req, res, next) => {
    try{
        const searchQuery = req.query.q || "";

        const news = await newsModel.find({
                $or: [
                    { title : { $regex: searchQuery, $options: 'i' } },
                    { content : { $regex: searchQuery, $options: 'i' } }
                ]
            })
            .populate("category", {'name': 1, 'slug': 1})
            .populate("author", "fullname")
            .sort({ createdAt: -1 })
            .lean();

        const commonData = await getCommonData();

        return res.status(200).json({
            success: true,
            message: "News found!",
            data: {
                news,
                searchQuery,
                ...commonData
            }
        });
    } catch(error){
        return next(error);
    }
}

const articleByAuthor = async (req, res, next) => {
    try{
        const id = req.params.id; 
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return next(createError("Invalid author ID!", 400));
        }

        const author = await userModel.findOne({ _id: req.params.id }).select("-password").lean();
        if(!author){
            return next(createError("Author not found!", 404));
        } 

        const news = await newsModel.find({ author: id })
            .populate("category", {'name': 1, 'slug': 1})
            .populate("author", "fullname")
            .sort({ createdAt: -1 })
            .lean();

        const commonData = await getCommonData();

        return res.status(200).json({
            success: true,
            message: "News found!",
            data: {
                news,
                author,
                ...commonData
            }
        });
    } catch(error){
        return next(error);
    }
}

const addComment = async (req, res, next) => {
    try{
        const id = req.params.id; 
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return next(createError("Invalid article ID!", 400));
        }
        
        const { name, content, email } = req.body;
        if(!name || !email || !content){
            return next(createError("All the fields are required!", 400));
        }

        const article = await newsModel.findById(id).lean();
        if (!article) {
            return next(createError("Article not found!", 404));
        }

        const comment = await commentModel.create({
            article: id, 
            name, 
            email, 
            content
        });

        const commonData = await getCommonData();

        return res.status(201).json({
            success: true,
            message: "Comment posted successfully!"
        });
    } catch(error){
        return next(error);
    }
}

module.exports = {
    index,
    articleByCategories,
    singleArticle,  
    search,
    articleByAuthor,
    addComment
}
