const path = require("path");
const fs = require("fs");
const express = require("express");

const app = express();
const filepath = path.resolve("db.json");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// GET All Users
app.get("/user", (req, res) => {
    const data = JSON.parse(fs.readFileSync(filepath, "utf-8"));
    res.send(data);
});

// POST New User
app.post("/user", (req, res) => {
    const data = JSON.parse(fs.readFileSync(filepath, "utf-8"));
    const body = req.body;
    const id = data.length ? data[data.length - 1].id + 1 : 1;
    data.push({ id, ...body });
    fs.writeFileSync(filepath, JSON.stringify(data));
    res.send(data);
});

// DELETE User by ID
app.delete("/user/:id", (req, res) => {
    const data = JSON.parse(fs.readFileSync(filepath, "utf-8"));
    const id = Number(req.params.id);
    const newdata = data.filter(item => item.id != id);
    fs.writeFileSync(filepath, JSON.stringify(newdata));
    res.send(newdata);
});

// PUT Update User by ID
app.put("/user/:id", (req, res) => {
    const data = JSON.parse(fs.readFileSync(filepath, "utf-8"));
    const body = req.body;
    const id = Number(req.params.id);
    const index = data.findIndex(obj => obj.id == id);
    data[index] = { id, ...body };
    fs.writeFileSync(filepath, JSON.stringify(data));
    res.send(data);
});

// PATCH Update User by ID
app.patch("/user/:id", (req, res) => {
    const data = JSON.parse(fs.readFileSync(filepath, "utf-8"));
    const body = req.body;
    const id = Number(req.params.id);
    const index = data.findIndex(obj => obj.id == id);
    data[index] = { ...data[index], ...body };
    fs.writeFileSync(filepath, JSON.stringify(data));
    res.send(data);
});

app.listen(4000, () => {
    console.log("Server is running at http://localhost:4000/user");
});



