const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");


async function authMiddleware(req, res, next){
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1]; // this will get the token from cookies or from headers

    if(!token){
        return res.status(401).json({
            message: "Unauthorized access, token is missing"
        })
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET) // this will verify the token and decode it
        const user = await userModel.findById(decoded.userId) // this will find the user by id and exclude the password field
        req.user = user
        return next() // this will call the next middleware or controller
    }
    catch(err){
        return res.status(401).json({
            message: "Unauthorized access, token is invalid"
        })
    }
}


module.exports = {
    authMiddleware
}