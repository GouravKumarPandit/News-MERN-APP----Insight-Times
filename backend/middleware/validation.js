const { body } = require("express-validator");

const loginValidation = [
    body('username')
        .trim()
        .notEmpty()
        .withMessage("Username is required")
        .matches(/^\S+$/)
        .withMessage('Username must not contain spaces')
        .isLength({ min: 5, max: 10 })
        .withMessage("Username must be 5 to 10 characters long."),

    body('password')
        .trim()
        .notEmpty()
        .withMessage("Password is required")
        .isLength({ min: 5, max: 12 })
        .withMessage("Username must be 5 to 12 characters long."),
];

const userValidation = [
    body("fullname")
        .trim()
        .notEmpty()
        .withMessage("Fullname is required")
        .isLength({ min: 5, max: 25 })
        .withMessage("Fullname must be 5 to 25 characters long."),

    body("username")
        .trim()
        .notEmpty()
        .withMessage("Username is required")
        .matches(/^\S+$/)
        .withMessage('Username must not contain spaces')
        .isLength({ min: 5, max: 12 })
        .withMessage("Username must be 5 to 12 characters long."),

    body("password")
        .trim()
        .notEmpty()
        .withMessage("Password is required")
        .isLength({ min: 5, max: 12 })
        .withMessage("Username must be 5 to 12 characters long."),

    body("role")
        .trim()
        .notEmpty()
        .withMessage("Role is required")
        .isIn(["admin", "author"])
        .withMessage("Role must be either 'admin' or 'author'."),
]

const userUpdateValidation = [
    body("fullname")
        .trim()
        .notEmpty()
        .withMessage("Fullname is required")
        .isLength({ min: 5, max: 25 })
        .withMessage("Fullname must be 5 to 25 characters long."),

    body("password")
        .optional({ checkFalsy: true })
        .isLength({ min: 5, max: 12 })
        .withMessage("Username must be 5 to 12 characters long."),

    body("role")
        .trim()
        .notEmpty()
        .withMessage("Role is required")
        .isIn(["admin", "author"])
        .withMessage("Role must be either 'admin' or 'author'."),
]

const categoryValidation = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Category name is required")
        .isLength({ min: 3, max: 20 })
        .withMessage("Category name must be 3 to 20 characters long."),

    body("description")
        .isLength({ max: 1000 })
        .withMessage("Description must be at most 1000 characters long."),
];

const articleValidation = [
    body("title")
        .trim()
        .notEmpty()
        .withMessage("Title is required")
        .isLength({ min: 7, max: 100 })
        .withMessage("Title must be 7 to 100 characters long."),

    body("content")
        .trim()
        .notEmpty()
        .withMessage("Content is required")
        .isLength({ min: 50, max: 1500 })
        .withMessage("Content must be 50 to 1500 characters long."),

    body("category")
        .trim()
        .notEmpty()
        .withMessage("Category is required")
];


module.exports = { 
    loginValidation,
    userValidation,
    userUpdateValidation,
    categoryValidation,
    articleValidation
}