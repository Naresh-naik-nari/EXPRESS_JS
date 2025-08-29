const { getRegister } = require("../MODELS/registerModels");
const bcrypt = require("bcrypt")

const postLoginController = (req, res) => {
    const { email, password } = req.body;
    const users = getRegister();
    const user = users.find(u => u.email === email);
    if (!user || !bcrypt.compareSync(password, user.password)) {
        return res.status(401).json({ error: "Invalid email or password" });
    }
    res.json(user);
};

module.exports = postLoginController;
