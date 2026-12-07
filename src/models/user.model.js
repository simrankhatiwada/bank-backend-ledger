const mongoose = require("mongoose")

const userSchema = mongoose.Schema({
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
    },
},{
    timestamps: true // when was user created, and when user data was updated that type so of timing will be given
})


userSchema.pre("save", async function(next){
    
})