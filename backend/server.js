const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;
const TASKS_FILE = path.join(__dirname, 'tasks.json');

app.use(cors());
app.use(express.json());

const readTasks = () => {
  if (!fs.existsSync(TASKS_FILE)) {
    fs.writeFileSync(TASKS_FILE, JSON.stringify([]));
    return [];
  }
  return JSON.parse(fs.readFileSync(TASKS_FILE, 'utf-8'));
};

const writeTasks = (tasks) => {
  fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
};

// GET /tasks - Get all tasks
app.get('/tasks', (req, res) => {
  res.json(readTasks());
});

// POST /tasks - Add a new task
app.post('/tasks', (req, res) => {
  const { title, description, completed = false, priority = 'medium' } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const tasks = readTasks();
  const newTask = {
    id: uuidv4(),
    title: title.trim(),
    description: (description || '').trim(),
    completed,
    priority,
    createdAt: new Date().toISOString(),
  };
  tasks.push(newTask);
  writeTasks(tasks);
  res.status(201).json(newTask);
});

// PUT /tasks/:id - Edit a task
app.put('/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { title, description, completed, priority } = req.body;
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return res.status(404).json({ error: 'Task not found' });

  tasks[index] = {
    ...tasks[index],
    title: title !== undefined ? title.trim() : tasks[index].title,
    description: description !== undefined ? description.trim() : tasks[index].description,
    completed: completed !== undefined ? completed : tasks[index].completed,
    priority: priority !== undefined ? priority : tasks[index].priority,
    updatedAt: new Date().toISOString(),
  };
  writeTasks(tasks);
  res.json(tasks[index]);
});

// DELETE /tasks/:id - Delete a task
app.delete('/tasks/:id', (req, res) => {
  const { id } = req.params;
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return res.status(404).json({ error: 'Task not found' });

  tasks.splice(index, 1);
  writeTasks(tasks);
  res.json({ message: 'Task deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Task Management API running on http://localhost:${PORT}`);
});
