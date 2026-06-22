const jwt = require("jsonwebtoken");

const isLoggedIn = async (req, res, next) => {
    try{
        const token = req.cookies.token;
        if(!token){
            return res.status(401).json({
                success: false,
                message: "Unauthorized Action!"
            })
        }

        const tokenData = jwt.verify(token, process.env.JWT_SECRET);
        req.id = tokenData.id;
        req.role = tokenData.role;
        req.fullname = tokenData.fullname;
        next();
    } catch(error){
        console.log(error.message)
        return res.status(500).json({
            success: false,
            message: "Internal Server Error!",
            error: error.message
        });
    }
}

module.exports = isLoggedIn;