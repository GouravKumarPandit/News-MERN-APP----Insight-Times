const mongoose = require("mongoose");
const commentModel = require("../models/Comment");
const newsModel = require("../models/News");
const createError = require("../utils/error-message");
const { validationResult } = require('express-validator');

const allComments = async (req, res, next) => {
    try{
        let comments;
        if(req.role === "admin"){
            comments = await commentModel.find()
                .populate("article", "title")
                .sort({ createdAt: -1 })
                .lean();
        } else{
            const articles = await newsModel.find({ author: req.id });
            const newsIds = articles.map(article => article._id);

            comments = await commentModel.find({ article: { $in: newsIds } })
                .populate("article", "title")
                .sort({ createdAt: -1 })
                .lean();
        }

        return res.status(200).json({
            success: true,
            message: "Comment fetched!",
            data: comments
        });
    } catch(error){
        return next(error);
    }
}

const updateCommentStatus = async (req, res, next) => {
    try{
        const id = req.params.id; 
        if(!mongoose.Types.ObjectId.isValid(id)){
            return next(createError("Invalid comment ID!", 400));
        }

        const comment = await commentModel.findById(id);
        if(!comment){
            return next(createError("Comment not found!", 404));
        }

        comment.status = req.body.status;
        await comment.save();

        return res.status(200).json({
            success: true,
            message: "Comment status updated successfully!",
            data: comment
        });
    } catch(error){
        return next(error);
    }
}

const deleteComment = async (req, res, next) => {
    try{
        const id = req.params.id; 
        if(!mongoose.Types.ObjectId.isValid(id)){
            return next(createError("Invalid comment ID!", 400));
        }

        const comment = await commentModel.findById(id);
        if(!comment){
            return next(createError("Comment not found!", 404));
        }

        await comment.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Comment deleted successfully!"
        });
    } catch(error){
        return next(error);
    }
}

module.exports = {
    allComments,
    updateCommentStatus,
    deleteComment
}