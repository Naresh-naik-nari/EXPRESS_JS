const express = require('express')
const path = require("path")
const fs = require("fs")
const jwt = require("jsonwebtoken")


const app = express()
const port = 5000
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const secretKey = "Naresh@123"
const filepath = path.resolve("database.json")

function verifyToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader.split(" ")[1];
    console.log(token)
    const decoded = jwt.verify(token, secretKey);
    req.user = decoded;
    next(); 
}

app.post("/login", (req, res) => {
    const { email, password } = req.body;
    const data = JSON.parse(fs.readFileSync(filepath, "utf-8"));
    const user = data.find(u => u.email === email && u.password === password);
    const token = jwt.sign(user, secretKey);  //{ expiresIn: '24h' }
    res.json({
        message: `Welcome ${user.username} you are logged in.`,
        data:user,
        token:token
    });
});

app.post("/register", (req, res) => {
    const body = req.body;
    const data = JSON.parse(fs.readFileSync(filepath, "utf-8"));
    const id = data.length ? data[data.length - 1].id + 1 : 1;
    data.push({ id, ...body });
    fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
    res.json({ message: "User registered successfully", data });
});

app.get("/home", verifyToken, (req, res) => {
    res.send(`Hello , this is a protected route.`);
});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "login.html"));
});

app.listen(port, () => console.log(`Server running at http://localhost:${port}`));

