import express from "express";
import fs from "fs";

const app = express();
const PORT = 3000;

app.use(express.json());

const readData = () => {
  const data = fs.readFileSync("db.json", "utf-8");
  return JSON.parse(data);
};

const writeData = (data) => {
  fs.writeFileSync("db.json", JSON.stringify(data, null, 2));
};

// GET all students
app.get("/students", (req, res) => {
  const data = readData();
  res.json(data.students);
});

// POST new student
app.post("/students", (req, res) => {
  const data = readData();
  const newStudent = req.body;

  newStudent.id = Date.now();
  data.students.push(newStudent);

  writeData(data);

  res.json({ message: "Student added", student: newStudent });
});

// PUT update student
app.put("/students", (req, res) => {
  const { id } = req.query;
  const data = readData();

  const index = data.students.findIndex(s => s.id == id);

  if (index === -1) {
    return res.json({ message: "Student not found" });
  }

  data.students[index] = { ...data.students[index], ...req.body };
  writeData(data);

  res.json({ message: "Student updated" });
});

// DELETE student
app.delete("/students/:id", (req, res) => {
  const { id } = req.params;
  const data = readData();

  data.students = data.students.filter(s => s.id != id);
  writeData(data);

  res.json({ message: "Student deleted" });
});

app.listen(PORT, () => {
  console.log("Server running on http://localhost:3000");
});

