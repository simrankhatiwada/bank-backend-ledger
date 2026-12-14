const express = require("express")
const cookieParser = require("cookie-parser")

const app = express();

app.use(express.json()) // this is middle ware, we use this cuz express server can't read data inside res.body so we use this so that it will be able to read it
app.use(cookieParser())


/**
 * - Routes required
 *
 */
const authRouter = require("./routes/auth.routes")
const accountRouter = require("./routes/account.routes")

/**
 * - User Routes
 */
app.use("/api/auth", authRouter)
app.use("/api/account", accountRouter)

module.exports = app;