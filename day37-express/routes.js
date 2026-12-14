const express = require("express");
const app = express();
app.use(express.json()); // needed to read JSON request bodies — see §5

let students = [
  { id: 1, name: "Aavej", marks: 86 },
  { id: 2, name: "Sai", marks: 94 },
];

// GET — read all
app.get("/students", (req, res) => {
  res.json(students);
});

// POST — create one
app.post("/students", (req, res) => {
  const newStudent = { id: Date.now(), ...req.body };
  students.push(newStudent);
  res.status(201).json(newStudent); // 201 = Created
});

// PUT — update one, by :id route parameter
app.put("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) return res.status(404).json({ error: "Student not found" });
  students[index] = { ...students[index], ...req.body };
  res.json(students[index]);
});

// DELETE — remove one, by :id route parameter
app.delete("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  students = students.filter((s) => s.id !== id);
  res.status(204).send(); // 204 = No Content, deleted successfully
});

app.listen(3000, () => console.log("Running on port 3000 http://localhost:3000"));
