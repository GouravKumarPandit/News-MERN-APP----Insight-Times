const isAdmin = (req, res, next) => {
    try{
        if(req.role === "admin"){
            next();
        } else{
            return res.status(401).json({
                success: false,
                message: "Unauthorized Action!"
            })
        }
    } catch(error){
        console.log(error.message)
        return res.status(500).json({
            success: false,
            message: "Internal Server Error!",
            error: error.message
        });
    }
}

module.exports = isAdmin;