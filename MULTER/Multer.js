const express=require("express")
const fs=require("fs")
const path=require("path")
const multer=require("multer")

const app=express()
const filepath=path.resolve("data.json")
const folder=path.resolve("uploads")
app.use(express.json())
app.use(express.urlencoded({extended : true}))


const storage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,folder)
    },
    filename:function(req,file,cb){
        const uniquesuffix=Date.now()+"."+file.mimetype.split("/")[1]
        cb(null,uniquesuffix)
    }
})

const uploads=multer({storage:storage})

app.get("/user/:id",(req,res)=>{
    const id=req.params.id;
    
    res.send(filenames)
})

// app.post("/file",uploads.single("image"),(req,res)=>{
//     const file=req.file;
//     res.send(file)
// })

// app.post("/user",uploads.array("image",5),(req,res)=>{
//     const body=req.body;
//     const file=req.file;
//     const data=JSON.parse(fs.readFileSync(filepath,"utf-8"))
//     const id=data.length?data[data.length-1].id+1:1;
//     data.push({id,...body,filename:file.fieldname})
//     fs.writeFileSync(filepath,JSON.stringify(data)
//     res.json(data)
// })

app.post("/user", uploads.array("image", 5), (req, res) => {
    const body = req.body;
    const files = req.files;
    const data = JSON.parse(fs.readFileSync(filepath, "utf-8"));
    const id = data.length ? data[data.length - 1].id + 1 : 1;
    const filenames = files.map(f => f.filename);  
    data.push({ id, ...body, filenames });  
    fs.writeFileSync(filepath, JSON.stringify(data, null, 2)); 
    res.json(data);
});

app.put("/user/:id",uploads.array("image"),(req, res) => {
    const data = JSON.parse(fs.readFileSync(filepath, "utf-8"));
    const body = req.body;
    const files=req.files;
    const id = Number(req.params.id);
    const index = data.findIndex(obj => obj.id == id);
    const filenames = files.length ? files.map(f => f.filename) : data[index].filenames;
    data[index] = { id, ...body, filenames };
    fs.writeFileSync(filepath, JSON.stringify(data));
    res.send(data);
});

app.delete("/user/:id", (req, res) => {
    const data = JSON.parse(fs.readFileSync(filepath, "utf-8"));
    const id = Number(req.params.id);
    const index = data.findIndex(item => item.id == id);
    const filenames = data[index].filenames; 
    // Delete files from uploads folder
    filenames.forEach(ele => {
        const pathfile = path.join(folder, ele);
    });
    // Remove user from data
    const newdata = data.filter(item => item.id != id);
    fs.writeFileSync(filepath, JSON.stringify(newdata));

    res.json(newdata);
});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});
app.listen(4000,()=>{
    console.log("server is running http://localhost:4000/user")
})