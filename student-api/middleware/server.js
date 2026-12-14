const express = require("express");
const app = express();
const requireAuth = require("./middleware/requireAuth");

app.use(express.json());

let students = [
  { id: 1, name: "Aavej", marks: 90 },
  { id: 2, name: "Rohan", marks: 80 },
  { id: 3, name: "Rahul", marks: 95 }
];


// =================== GET ===================

// Get all students
app.get("/students", (req, res) => {
  res.json(students);
});

// Get one student
app.get("/students/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student Not Found" });
  }

  res.json(student);
});


// =================== POST ===================

// Add student
app.post("/students", (req, res) => {

  students.push(req.body);

  res.status(201).json({
    message: "Student Added",
    student: req.body
  });

});


// =================== PUT ===================

// Update entire student
app.put("/students/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Student Not Found"
    });
  }

  students[index] = req.body;

  res.json({
    message: "Student Updated",
    student: students[index]
  });

});


// =================== PATCH ===================

// Update only marks or name
app.patch("/students/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student Not Found"
    });
  }

  Object.assign(student, req.body);

  res.json({
    message: "Student Partially Updated",
    student
  });

});


// =================== DELETE ===================

// Delete student
app.delete("/students/:id", (req, res) => {

  const id = parseInt(req.params.id);

  students = students.filter(s => s.id !== id);

  res.json({
    message: "Student Deleted"
  });

});


app.listen(3000, () => {
  console.log("Server Running on Port 3000");
});