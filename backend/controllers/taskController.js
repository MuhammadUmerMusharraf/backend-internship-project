const Task = require("../models/Task");

const getTasks = async(req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch {
        res.status(500).json({ message: "Error fetching tasks" });
    }
};

const createTask = async(req, res) => {
    try {
        const { title, description } = req.body;

        if (!title || !description) {
            return res.status(400).json({ message: "All fields required" });
        }

        const task = await Task.create({ title, description });
        res.status(201).json(task);
    } catch {
        res.status(500).json({ message: "Error creating task" });
    }
};

const updateTask = async(req, res) => {
    try {
        const updated = await Task.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
        });
        res.json(updated);
    } catch {
        res.status(500).json({ message: "Error updating task" });
    }
};

const deleteTask = async(req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted" });
    } catch {
        res.status(500).json({ message: "Error deleting task" });
    }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };