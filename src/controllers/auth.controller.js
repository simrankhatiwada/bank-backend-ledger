const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const emailService = require("../services/email.service")

/**  
 *  - user register controller 
 *  - POST /api/auth/regsiter
*/
async function userRegisterController(req, res) { // in this controller we will get some data and with that data we have to create user
    const {email, password, name} = req.body

    const isExists = await userModel.findOne({
        email: email  
    })
    // we check here if the email already exist or not 

    if(isExists){ // give failed message if email is already exist in database
        return res.status(422).json({
            message: "User already exists with email.",
            status: "failed"
        })
    }

    const user = await userModel.create({
        email, password, name
    })

    const token = jwt.sign({userId:user._id}, process.env.JWT_SECRET, {expiresIn: "3d"}) // this creates token, and it will exprire in 3 days

    res.cookie("token", token)

    res.status(201).json({
        user: {
            _id: user._id,
            email: user.email,
            name: user.name
        },
        token 
    })

    await emailService.sendRegisterationEmail(user.email, user.name)

    // to set token on cookies we need a package cookie-parser 


    // user lai login rakna ko lagi we need jwt token

}
/**
 * - user login controller
 * - POST /api/auth/
 */
async function userLoginController(req, res){
    const {email, password} = req.body;
    const user = await userModel.findOne({email}).select("+password") // this will find email also and password also from database

    if(!user) {
        return res.status(401).json({
            message: "Email or password is INVALID"
        })
    }

    const isValidPassword = await user.comparePassword(password) 

    if(!isValidPassword){
        return res.status(401).json({
            message: "Email or password is INVALID"
        })
    }

    const token = jwt.sign({userId:user._id}, process.env.JWT_SECRET, {expiresIn: "3d"}) // this creates token, and it will exprire in 3 days

    res.cookie("token", token)

    res.status(200).json({
        user: {
            _id: user._id,
            email: user.email,
            name: user.name
        },
        token 
    })
}

module.exports = {
    userRegisterController,
    userLoginController
}
