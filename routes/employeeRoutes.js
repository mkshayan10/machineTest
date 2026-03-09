const router = require("express").Router()
const Employee = require("../models/employee")
const auth = require("../middleware/authMiddleware")

router.post("/",auth,async(req,res)=>{
 const emp = new Employee(req.body)
 await emp.save()
 res.json(emp)
})

router.get("/",auth,async(req,res)=>{
 const emp = await Employee.find()
 res.json(emp)
})

router.put("/:id",auth,async(req,res)=>{
 const emp = await Employee.findByIdAndUpdate(req.params.id,req.body,{new:true})
 res.json(emp)
})

router.delete("/:id",auth,async(req,res)=>{
 await Employee.findByIdAndDelete(req.params.id)
 res.json("Employee Deleted")
})

module.exports = router