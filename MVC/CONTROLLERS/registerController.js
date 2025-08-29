const { getRegister, postRegister } = require("../MODELS/registerModels");
const bcrypt=require("bcrypt")
const getRegisterControllers = (req, res) => {
    try {
        const data = getRegister();
        res.json(data);
    } catch (error) {
        res.json({ error: "Failed to fetch users." });
    }
};

const postRegisterControllers = (req, res) => {
    try {
        const data = getRegister();
        const body = req.body;
        const existingUser = data.find(user => user.email == body.email);
        if (existingUser) {
            return res.json({ error: "Email already registered" });
        }
        const hashedpassword=bcrypt.hashSync(body.password,10)
        const id = data.length ? data[data.length - 1].id + 1 : 1;
        const newUser = { id, ...body ,password:hashedpassword};
        const updatedData = [...data, newUser];
        postRegister(updatedData); 
        res.status(201).json(newUser); 
    } catch (error) {
        res.json({ error: "Failed to register user." });
    }
};

module.exports = { getRegisterControllers, postRegisterControllers };
