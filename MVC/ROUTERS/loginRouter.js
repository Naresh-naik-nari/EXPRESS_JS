const express = require("express");
const postLoginController = require("../CONTROLLERS/loginController");
const loginRouter = express.Router();

loginRouter.post("/",postLoginController)

module.exports = loginRouter;
