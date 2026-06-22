const { default: mongoose } = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const userModel = require("../models/User");
const newsModel = require("../models/News");
const categoryModel = require("../models/Category");
const settingModel = require("../models/Settings");
const createError = require("../utils/error-message");
const { validationResult } = require('express-validator');
const fs = require("fs");
const path = require("path");
const { clearCommonDataCache } = require("../services/commonData");

// LOGIN AND LOGOUT FUNCTIONALITY 
const loginPage = async (req, res) => {
    // THIS FUNCTION WILL BE RESPONSIBLE TO OPEN LOGIN FORM
}

const adminLogin = async (req, res, next) => {
    try{
        const errors = validationResult(req); // If there is any error in the validation.
        if(!errors.isEmpty()){
            return res.status(400).json({
                success: false, 
                message: errors.array()
            });
        }

        const { username, password } = req.body;

        const user = await userModel.findOne({ username: username});
        if(!user){
            return next(createError("Invalid Username!", 401));
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return next(createError("Invalid Password!", 401));
        }

        const jwtData = {
            id: user._id,
            role: user.role,
            fullname: user.fullname
        }
        const token = jwt.sign(
            jwtData,
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 60 * 60 * 1000,
            sameSite: "lax"
        });

        const userData = user.toObject();
        delete userData.password;

        return res.status(200).json({
            success: true,
            message: "User logged-in successfully!",
            data: userData
        })

    } catch(error){
        return next(error);
    }
}   

const logout = async (req, res, next) => {
    try{
        res.clearCookie("token");
        
        return res.status(200).json({
            success: true,
            message: "User logged-out successfully!",
            data: null
        })

    } catch(error){
        return next(error);
    }
}

// ADMIN & AUTHOR PAGES
const dashboard = async (req, res, next) => {
    try{
        let articleCount;
        if(req.role == "author"){
            articleCount = await newsModel.countDocuments({ author: req.id });
        } else{
            articleCount = await newsModel.countDocuments();    
        }
        const categoryCount = await categoryModel.countDocuments();
        const userCount = await userModel.countDocuments();
        
        return res.status(200).json({
            success: true,
            message: "Data fetched successfully!",
            data: {
                article: articleCount,
                categories: categoryCount,
                users: userCount
            }
        });
    } catch(error){
        return next(error);
    }
}

const settings = async (req, res, next) => {
    // THIS WILL RESPONSIBLE TO OPEN SETTING FORM
    try{
        const settings = await settingModel.findOne().lean();

        return res.status(200).json({
            success: true,
            message: "Setting found!",
            data: settings
        });
    } catch(error){
        return next(error);
    }
}

const saveSettings = async (req, res, next) => {
    try{
        const { website_title, footer_description, linkedin, github, instagram } = req.body;
        if(!website_title || !footer_description){
            return res.status(400).json({
                success: false,
                message: "Title and Description is required!"
            });
        }

        const website_logo = req.file ? req.file.filename : null;
        
        let setting = await settingModel.findOne();
        if(!setting){
            setting = new settingModel();
        }

        setting.website_title = website_title;
        setting.footer_description = footer_description;
        setting.linkedin = linkedin || "";
        setting.github = github || "";
        setting.instagram = instagram || "";
        
        if(website_logo){
            if(setting.website_logo){
                const logoPath = path.join(__dirname, "../public/uploads", setting.website_logo);
                if(fs.existsSync(logoPath)){
                    fs.unlinkSync(logoPath);
                }
            }
            setting.website_logo = website_logo;
        }

        await setting.save();
        clearCommonDataCache();

        return res.status(200).json({
            success: true,
            message: "Setting saved successfully!",
            data: setting
        });
    } catch(error){
        return next(error);
    }
}

// USER RELATED FUNCTIONS
const allUsers = async (req, res, next) => {
    try{
        const users = await userModel.find().select("-password").lean();

        return res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            data: users
        });
    } catch(error){
        return next(error);
    }
}

const addUserPage = async (req, res) => {
    // This function will open the Add User Form. 
}

const addUser = async (req, res, next) => {
    try {
        const errors = validationResult(req); // If there is any error in the validation.
        if(!errors.isEmpty()){
            return res.status(400).json({
                success: false, 
                message: errors.array()
            });
        }

        const { fullname, username, password, role } = req.body;

        // Create user
        const newUser = await userModel.create({
            fullname,
            username,
            password,
            role
        });

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            data: newUser
        });

    } catch (error) {
        return next(error);
    }
};

const updateUserPage = async (req, res, next) => {
    try{
        const id = req.params.id; 

        // Validate MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return next(createError("Invalid user ID!", 400));
        }

        const user = await userModel.findById(id).lean();
        if(!user){
            return next(createError("User not found!", 404));
        }

        return res.status(200).json({
            success: true, 
            message: "User found",
            data: user
        });
    } catch(error){
        return next(error);
    }
}

const updateUser = async (req, res, next) => {
    // Username can't be change!
    try{
        const errors = validationResult(req); // If there is any error in the validation.
        if(!errors.isEmpty()){
            return res.status(400).json({
                success: false, 
                message: errors.array()
            });
        }
        
        const id = req.params.id; 

        if(!mongoose.Types.ObjectId.isValid(id)){
            return next(createError("Invalid user ID!", 400));
        }
        
        const { fullname, role, password } = req.body;

        const user = await userModel.findById(id);
        if(!user) {
            return next(createError("User not found!", 404));
        }

        user.fullname = fullname || user.fullname;
        if(password)
            user.password = password;
        user.role = role || user.role;
        await user.save();

        return res.status(200).json({
            success: true, 
            message: "User updated successfully!",
            data: user
        });
        
    } catch(error){
        return next(error);
    }
}

const deleteUser = async (req, res, next) => {
    try{
        const id = req.params.id;

        if(!mongoose.Types.ObjectId.isValid(id)){
            return next(createError("Invalid user ID!", 400));
        }

        const user = await userModel.findById(id);

        if(!user) {
            return next(createError("User not found!", 404));
        }

        const article = await newsModel.findOne({ author: id });
        if(article){
            return next(createError("User has article!", 400));
        }

        await user.deleteOne();

        return res.status(200).json({
            success: true,
            message: "User deleted successfully!",
            data: null
        });
    } catch(error){
        return next(error);
    }
}


module.exports = {
    loginPage,
    adminLogin,
    logout,
    dashboard,
    settings,
    saveSettings,
    allUsers,
    addUserPage,
    addUser,
    updateUserPage,
    updateUser,
    deleteUser
} 