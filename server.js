const express = require("express");
const app = express();
const cors = require("cors");
app.use(cors());
app.use(express.json());

let tasks = [];

// GET all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// POST add task
app.post("/tasks", (req, res) => {
  const { text, tag } = req.body;

  const newTask = {
    id: Date.now(),
    text,
    tag
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  tasks = tasks.filter(task => task.id !== id);
  res.json({ message: "Task deleted" });
});

// UPDATE task
app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const { text, tag } = req.body;

  tasks = tasks.map(task =>
    task.id === id ? { ...task, text, tag } : task
  );

  res.json({ message: "Task updated" });
});

app.listen(3000, () => console.log("Server running on port 3000"));