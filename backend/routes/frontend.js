const express = require("express");
const router = express.Router();
const siteController = require("../controllers/siteController");

// Home page route 
router.get("/", siteController.index);
router.get("/category/:name", siteController.articleByCategories);
router.get("/single/:id", siteController.singleArticle);
router.get("/search", siteController.search);
router.get("/author/:id", siteController.articleByAuthor);
router.post("/single/:id/comment", siteController.addComment);

// 404 Middleware 
router.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: "Page not found!"
    })
});

// 500 Error Handler 
router.use((error, req, res, next) => {
    console.log(error.stack);
    // In this function we are handling all the frontend error like 400, 401, 500...etc. 
    const status = error.status || 500;

    return res.status(status).json({
        success: false,
        message: error.message || "Something went wrong!"
    });
});

module.exports = router;
