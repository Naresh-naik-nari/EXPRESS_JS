const path = require("path");
const fs = require("fs");

const filepath = path.resolve("DATA", "RegisterData.json");
if (!fs.existsSync(filepath)) {
    fs.writeFileSync(filepath, "[]", "utf-8");
}
const getRegister = () => {
    try {
        const data = fs.readFileSync(filepath, "utf-8");
        return JSON.parse(data) || [];
    } catch (err) {
        console.error("Error reading register data:", err.message);
        return [];  // Return empty array instead of error message
    }
};

// Write user data
const postRegister = (data) => {
    try {
        fs.writeFileSync(filepath, JSON.stringify(data), "utf-8"); // nicely formatted
    } catch (err) {
        console.error("Error writing register data:", err.message);
    }
};

module.exports = { getRegister, postRegister };
