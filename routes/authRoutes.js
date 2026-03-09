const router = require("express").Router();
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

router.post("/register", async(req,res)=>{

 const hashedPassword = await bcrypt.hash(req.body.password,10)

 const user = new User({
   name:req.body.name,
   email:req.body.email,
   password:hashedPassword
 })

 await user.save()

 res.json("User Registered")

})

router.post("/login", async(req,res)=>{

 const user = await User.findOne({email:req.body.email})

 if(!user) return res.json("User not found")

 const validPass = await bcrypt.compare(req.body.password,user.password)

 if(!validPass) return res.json("Wrong password")

 const token = jwt.sign({id:user._id},"secret")

 res.json({token})

})

module.exports = router