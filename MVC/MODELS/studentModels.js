const path = require("path");
const fs = require("fs");

const filepath = path.resolve("DATA", "studentData.json");

if (!fs.existsSync(filepath)) {
    fs.writeFileSync(filepath, "[]", "utf-8");
}

// Read student data
const getStudent = () => {
    try {
        const data = fs.readFileSync(filepath, "utf-8");
        return JSON.parse(data) || [];
    } catch (err) {
        console.error("Error reading student data:", err.message);
        return []; // Always return an array to prevent crash
    }
};

// Write student data
const postStudent = (data) => {
    try {
        fs.writeFileSync(filepath, JSON.stringify(data, null, 2), "utf-8"); t
    } catch (err) {
        console.error("Error writing student data:", err.message);
    }
};

module.exports = { getStudent, postStudent };
