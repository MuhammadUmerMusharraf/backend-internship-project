const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [{
    id: 1,
    title: "Learn Backend",
    description: "Practice CRUD API",
    completed: false,
}, ];

app.get("/", (req, res) => {
    res.send("Server Running");
});

app.get("/api/test", (req, res) => {
    res.json({ message: "API working" });
});

app.get("/api/tasks", (req, res) => {
    res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
    const { title, description } = req.body;

    if (!title || !description) {
        return res.status(400).json({ message: "Title and description are required" });
    }

    const newTask = {
        id: Date.now(),
        title,
        description,
        completed: false,
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

app.put("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find((t) => t.id === id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    const { title, description, completed } = req.body;

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (completed !== undefined) task.completed = completed;

    res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = tasks.findIndex((t) => t.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Task not found" });
    }

    tasks.splice(index, 1);
    res.json({ message: "Task deleted successfully" });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});