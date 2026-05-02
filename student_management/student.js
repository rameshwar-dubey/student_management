const express = require("express");
const app = express();

app.use(express.json());

let students = [];
let currentid = 1;



app.post("/students", (req, res) => {
    const { name, marks } = req.body;

    
    if (!name || marks === undefined) {
        return res.status(400).json({ msg: "name and marks are required" });
    }

    if (marks < 0) {
        return res.status(400).json({ msg: "marks >= 0" });
    }

    const newStudent = {
        id: currentid++,
        name,
        marks
    };

    students.push(newStudent);

    res.status(201).json(newStudent);
});


app.get("/students", (req, res) => {
    res.json(students);
});


app.put("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { name, marks } = req.body;

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ msg: "student not found" });
    }

    if (name !== undefined && name === "") {
        return res.status(400).json({ msg: "name cannot be empty" });
    }

    if (marks !== undefined && marks < 0) {
        return res.status(400).json({ message: "marks >= 0" });
    }

    if (name !== undefined) student.name = name;
    if (marks !== undefined) student.marks = marks;

    res.json(student);
});


app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    students.splice(index, 1);

    res.json({ msg: "Student deleted" });
});


app.listen(3000,()=>{
    console.log("server started at port 3000");
});