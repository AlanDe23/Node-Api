const express = require("express")
const bodyparser = require("body-parser")
const path = require("path")
const cors = require("cors")

const app = express()

// import routings 
const authRoutes = require("./router/auth")
const userRouter = require("./router/User.js")
const menuRouter = require("./router/Menu.js")



// configure  body parse 
app.use(bodyparser.urlencoded({extended: true }))
app.use(bodyparser.json())
// configure static folder

app.use("/uploads", express.static(path.join(__dirname, "uploads")))

//configure header  http - cors
app.use(cors())


//configure routings 
app.use("/api" , authRoutes)
app.use("/api" , userRouter)
app.use("/api" , menuRouter)

module.exports = app;