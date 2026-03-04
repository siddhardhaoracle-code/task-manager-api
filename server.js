// Create an Express server with REST API endpoints for a task manager
// Endpoints: GET /tasks, POST /tasks, PUT /tasks/:id, DELETE /tasks/:id
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

app.use(bodyParser.json());

let tasks = [];
let currentId = 1;
// GET /tasks - Retrieve all tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
}); 
// POST /tasks - Create a new task
app.post('/tasks', (req, res) => {
  const { title, description } = req.body;
    const newTask = { id: currentId++, title, description };
    tasks.push(newTask);
    res.status(201).json(newTask);
});
// PUT /tasks/:id - Update a task by ID
app.put('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const { title, description } = req.body;
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.title = title || task.title;
        task.description = description || task.description;
        res.json(task);
    } else {
        res.status(404).json({ message: 'Task not found' });
    }
});
// DELETE /tasks/:id - Delete a task by ID
app.delete('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    if (taskIndex !== -1) {
        tasks.splice(taskIndex, 1);
        res.status(204).send();
    } else {
        res.status(404).json({ message: 'Task not found' });
    }
});
app.listen(port, () => {
    console.log(`Task manager server running at http://localhost:${port}`);
});

