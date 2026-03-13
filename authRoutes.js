const express = require("express")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const User = require("../models/User")

const router = express.Router()

// Register
router.post("/register",async(req,res)=>{

const {name,email,password} = req.body

const exist = await User.findOne({email})

if(exist){
return res.json({message:"User already exists"})
}

const hash = await bcrypt.hash(password,10)

const user = await User.create({
name,
email,
password:hash
})

const token = jwt.sign({id:user._id},"secretkey")

res.json({user,token})

})

// Login
router.post("/login",async(req,res)=>{

const {email,password} = req.body

const user = await User.findOne({email})

if(!user){
return res.json({message:"User not found"})
}

const match = await bcrypt.compare(password,user.password)

if(!match){
return res.json({message:"Wrong password"})
}

const token = jwt.sign({id:user._id},"secretkey")

res.json({user,token})

})

module.exports = router