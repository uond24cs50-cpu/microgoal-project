const express = require("express")
const Goal = require("../models/Goal")
const authMiddleware = require("../middleware/authMiddleware")

const router = express.Router()

// Create goal
router.post("/",authMiddleware,async(req,res)=>{

const goal = await Goal.create({
title:req.body.title,
user:req.user
})

res.json(goal)

})

// Get goals
router.get("/",authMiddleware,async(req,res)=>{

const goals = await Goal.find({user:req.user})

res.json(goals)

})

// Update goal
router.put("/:id",authMiddleware,async(req,res)=>{

const goal = await Goal.findById(req.params.id)

if(!goal){
return res.json({message:"Goal not found"})
}

goal.completed = req.body.completed

await goal.save()

res.json(goal)

})

// Delete goal
router.delete("/:id",authMiddleware,async(req,res)=>{

await Goal.findByIdAndDelete(req.params.id)

res.json({message:"Goal deleted"})

})

module.exports = router