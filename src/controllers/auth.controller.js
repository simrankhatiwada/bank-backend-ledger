const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")

/**  
 *  - user register controller 
 *  - POST /api/auth/regsiter
*/
async function userRegisterController(req, res) { // in this controller we will get some data and with that data we have to create user
    const {email, password, name} = req.body

    const isExists = await userModel.finOne({ // we check here if the email already exist or not 
        email: email  
    })

    if(isExists){ // give failed message if email is already exist in database
        return res.status(422).json({
            message: "User already exists with email.",
            status: "failed"
        })
    }

    const user = await userModel.create({
        email, password, name
    })

    const token = jwt.sign({userId:_id}, process.env.JWT_SECRET, {expiresIn: "3d"})


    // user lai login rakna ko lagi we need jwt token

}


module.exports = {
    userRegisterController
}