const express=require("express")
const cors = require("cors")
const registerRouter = require("./ROUTERS/registerRouter")
const studentRouter = require("./ROUTERS/studentsRouter")
const loginRouter = require("./ROUTERS/loginRouter")

const app=express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
const port=process.env.PORT || 5000


app.use("/register",registerRouter)
app.use("/student",studentRouter)
app.use("/login",loginRouter)

app.listen(port,()=>{
    console.log(`server is running http://localhost:${port}`)
})