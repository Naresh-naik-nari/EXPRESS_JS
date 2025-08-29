const { getStudent, postStudent } = require("../MODELS/studentModels");

const getStudentControllers = (req, res) => {
    try {
        const data = getStudent();
        res.json(data);
    } catch (error) {
        res.json({ error: "Failed to fetch student data." });
    }
};

const postStudentControllers = (req, res) => {
    try {
        const body = req.body;
        if (!body.name || !body.email || !body.course) {
            return res.json({ error: "Missing required student fields." });
        }
        const data = getStudent();
        const id = data.length ? data[data.length - 1].id + 1 : 1;
        const newStudent = { id, ...body };
        const updatedData = [...data, newStudent];
        postStudent(updatedData); 
        res.json(newStudent); 
    } catch (error) {
        res.json({ error: "Failed to add student." });
    }
};

module.exports = { getStudentControllers, postStudentControllers };
