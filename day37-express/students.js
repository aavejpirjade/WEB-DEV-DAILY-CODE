const express = require("express");
const app = express();

app.use(express.json());

const students = [
  { id: 1, name: "Aavej", marks: 85 },
  { id: 2, name: "Kabir", marks: 92 },
  { id: 3, name: "Rohan", marks: 75 },
  { id: 4, name: "Aditi", marks: 88 },
  { id: 5, name: "Rahul", marks: 65 },
];

app.get("/students", (req, res) => {
  let result = [...students];

  // Filtering
  if (req.query.minMarks) {
    result = result.filter(
      (s) => s.marks >= Number(req.query.minMarks)
    );
  }

  // Sorting
  if (req.query.sort) {
    const dir = req.query.order === "desc" ? -1 : 1;

    result.sort((a, b) =>
      a[req.query.sort] > b[req.query.sort] ? dir : -dir
    );
  }

  // Pagination
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const start = (page - 1) * limit;

  result = result.slice(start, start + limit);

  res.json({
    page,
    limit,
    total: students.length,
    data: result,
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});