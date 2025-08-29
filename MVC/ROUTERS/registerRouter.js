const express=require("express")
const { getRegisterControllers, postRegisterControllers } = require("../CONTROLLERS/registerController")

const registerRouter=express.Router()

registerRouter.get("/",getRegisterControllers)
registerRouter.post("/",postRegisterControllers)

module.exports=registerRouter