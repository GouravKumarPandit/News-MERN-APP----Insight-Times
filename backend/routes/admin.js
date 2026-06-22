const express = require("express");
const router = express.Router();

// VALIDATION MIDDLEWARE 
const isValid = require("../middleware/validation")

const newsController = require("../controllers/articleController");
const categoryController = require("../controllers/categoryController");
const commentController = require("../controllers/commentController");
const userController = require("../controllers/userController");
const isLoggedIn = require("../middleware/isLoggedIn");
const isAdmin = require("../middleware/isAdmin");
const upload = require("../middleware/multer");

// Login Routes
router.get("/login", userController.loginPage);
router.post("/index", isValid.loginValidation, userController.adminLogin);
router.get("/logout", isLoggedIn, userController.logout);
router.get("/dashboard", isLoggedIn, userController.dashboard);
router.get("/settings", isLoggedIn, isAdmin, userController.settings);
router.post("/save-settings", isLoggedIn, isAdmin, upload.single("website_logo"), userController.saveSettings);

// User CRUD Routes 
router.get("/users", isLoggedIn, isAdmin, userController.allUsers);
router.get("/add-user", isLoggedIn, isAdmin, userController.addUserPage);
router.post("/add-user", isLoggedIn, isAdmin, isValid.userValidation, userController.addUser);
router.get("/update-user/:id", isLoggedIn, isAdmin, userController.updateUserPage);
router.post("/update-user/:id", isLoggedIn, isAdmin, isValid.userUpdateValidation, userController.updateUser);
router.get("/delete-user/:id", isLoggedIn, isAdmin, userController.deleteUser);

// Category CRUD Routes 
router.get("/category", isLoggedIn, isAdmin, categoryController.allCategory);
router.get("/add-category", isLoggedIn, isAdmin, categoryController.addCategoryPage);
router.post("/add-category", isLoggedIn, isAdmin, isValid.categoryValidation, categoryController.addCategory);
router.get("/update-category/:id", isLoggedIn, isAdmin, categoryController.updateCategoryPage);
router.post("/update-category/:id", isLoggedIn, isAdmin, isValid.categoryValidation, categoryController.updateCategory);
router.get("/delete-category/:id", isLoggedIn, isAdmin, categoryController.deleteCategory);

// News CRUD Routes 
router.get("/news", isLoggedIn, newsController.allNews);
router.get("/add-news", isLoggedIn, newsController.addNewsPage);
router.post("/add-news", isLoggedIn, upload.single("image"), isValid.articleValidation, newsController.addNews);
router.get("/update-news/:id", isLoggedIn, newsController.updateNewsPage);
router.post("/update-news/:id", isLoggedIn, upload.single("image"), isValid.articleValidation, newsController.updateNews);
router.get("/delete-news/:id", isLoggedIn, newsController.deleteNews);

// Comment Routes 
router.get("/comments", isLoggedIn, commentController.allComments);
router.post("/update-comment-status/:id", isLoggedIn, commentController.updateCommentStatus);
router.delete("/delete-comment/:id", isLoggedIn, commentController.deleteComment);

// 404 Middleware 
router.use(isLoggedIn, (req, res) => {
    res.status(404).json({
        success: false,
        message: "Page not found!"
    })
});

// 500 Error Handler 
router.use((error, req, res, next) => {
    console.log(error.message);
    // In this function we are handling all the error like 400, 401, 500...etc. 
    const status = error.status || 500;

    return res.status(status).json({
        success: false,
        message: error.message || "Something went wrong!"
    });
});

module.exports = router;