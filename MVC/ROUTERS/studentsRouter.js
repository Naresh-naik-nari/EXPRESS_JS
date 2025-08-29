const express=require("express")
const { getStudentControllers, postStudentControllers } = require("../CONTROLLERS/studentController")

const studentRouter=express.Router()

studentRouter.get("/",getStudentControllers)
studentRouter.post("/",postStudentControllers)

module.exports=studentRouter