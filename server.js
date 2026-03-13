const express = require("express")
const mongoose = require("mongoose")
const dotenv = require("dotenv")
require("dotenv").config()

dotenv.config()

const authRoutes = require("./routes/authRoutes")
const goalRoutes = require("./routes/goalRoutes")

const app = express()

app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/microgoals")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err))

app.use("/api/auth",authRoutes)
app.use("/api/goals",goalRoutes)

app.listen(5000,()=>{
console.log("Server running on port 5000")
})