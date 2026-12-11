const express = require('express');
const app = express();

// Allows Express to read JSON data
app.use(express.json());

// Logs the incoming request
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.use(express.static('public'));

// Environment variable
const greeting = process.env.GREETING || 'Welcome to my dashboard!';

// This array stores the to-do items
let items = [];

app.get('/api/items', (req, res) => {
    res.json(items);
});

// POST endpoint - adds a new item
app.post('/api/items', (req, res) => {
    const { task } = req.body;

    if (!task) {
        return res.status(400).json({ error: 'A task is required.' });
    }

    const newItem = {
        task: task
    };

    items.push(newItem);

    res.status(201).json({
        message: 'Item added successfully!',
        item: newItem
    });
});

// GET endpoint will display the environment variable greeting
app.get('/api/message', (req, res) => {
    res.json({ message: greeting });
});

// Starts the server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});