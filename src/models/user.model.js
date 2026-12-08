const mongoose = require("mongoose")
const bcrypt = require("bcryptjs") // used to hash password

const userSchema = new mongoose.Schema({
    email:{
        type: String,
        required: [ true, "Email is required for creating a user"],
        trim: true,
        lowercase: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Inavlid email address"],
        unique: [true, "Email already exists."]
    },
    name:{
        type: String,
        required: [true, "Name is required for creating an account"]
    },
    password:{
        type: String,
        required: [true, "Password is required for creating an account"],
        minlength: [6, "password should be contain more than 6 character"],
        select: false // if we are asking for user data than password will not come default, if we need it we need to call it explecitly
        // but because of this select we got one problem while login, cuz while login we can't login without password and it is not able to compare password to database so in 
        // so in auth controller while we use findOne in email we also do select password so that it will be able to read password frome database and compare it
    },
},{
    timestamps: true // when was user created, and when user data was updated that type so of timing will be given
})


userSchema.pre("save", async function(next){ // pre will save it in database    
    if(!this.isModified("password")){ // will check if the password is modified or not
        return
    }

    const hash = await bcrypt.hash(this.password, 10) // it will encrypt the password and store it in hash
    this.password = hash // hashed password will be store in place of password

    return
})

userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password) // it will compare if the password given is true with the password in database, it will return true or false
}

const userModel = mongoose.model("user", userSchema)

module.exports = userModel

