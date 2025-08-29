import User from '../MODELS/registermodel.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

export const LoginController = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.json({ message: "User not found" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ message: "Invalid credentials" });
        }
        const token = jwt.sign({ id: user._id }, 'naresh', { expiresIn: "1h" });
        return res.json({ message: "Login successful", token });
    } catch (error) {
        console.error("Error logging in user:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};
