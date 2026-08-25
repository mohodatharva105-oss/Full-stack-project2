const express = require("express");

const app = express();

app.use(express.json());

let students = [
    {
        id: 1,
        name: "Atharva",
        course: "IT"
    }
];


// GET API
app.get("/students", (req, res) => {
    res.json(students);
});


// POST API
app.post("/students", (req, res) => {

    const { name, course } = req.body;

    // Basic validation
    if (!name || !course) {
        return res.status(400).json({
            message: "Name and course are required"
        });
    }

    const student = {
        id: students.length + 1,
        name: name,
        course: course
    };

    students.push(student);

    res.status(201).json({
        message: "Student added successfully",
        student: student
    });
});


// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000/students");
});