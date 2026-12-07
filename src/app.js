const express = require("express")
const authRouter = require("./routes/auth.routes")

const app = express();

app.use(express.json()) // this is middle ware, we use this cuz express server can't read data inside res.body so we use this so that it will be able to read it

app.use("/api/auth", authRouter)

module.exports = app;