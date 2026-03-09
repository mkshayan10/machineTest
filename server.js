const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const authRoutes = require("./routes/authRoutes")
const employeeRoutes = require("./routes/employeeRoutes")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/mernEmployee")

app.use("/api/auth", authRoutes)
app.use("/api/employees", employeeRoutes)

app.listen(5000, () => {
  console.log("Server running on port 5000")
})