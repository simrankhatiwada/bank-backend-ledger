const mongoose = require("mongoose");

function connectToDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Server is Connected to DB")
    })
    .catch(err =>{
        console.log("Error connecting to DB")
        process.exit(1) // if server is not connected to database then we will terminate the process
    })
}

module.exports = connectToDB