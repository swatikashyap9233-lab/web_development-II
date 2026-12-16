const express = require("express");
const app = express();

app.use(express.json());

let students = [];

// POST - Add student
app.post("/students", (req, res) => {
    students.push(req.body);
    res.send("Student added successfully");
});

// GET - Display students
app.get("/students", (req, res) => {
    res.json(students);
});

// PUT - Update student
app.put("/students/:id", (req, res) => {
    let id = req.params.id;
    students[id] = req.body;
    res.send("Student updated");
});

// DELETE - Delete student
app.delete("/students/:id", (req, res) => {
    let id = req.params.id;
    students.splice(id, 1);
    res.send("Student deleted");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
