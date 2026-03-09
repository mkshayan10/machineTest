const mongoose = require("mongoose")

const employeeSchema = new mongoose.Schema({
  name: String,
  age: Number,
  department: String,
  email: String,
  phone: String
})

module.exports = mongoose.model("Employee", employeeSchema)