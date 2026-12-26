const express = require('express');
const db = require('./db');

const app = express();
app.use(express.json());
app.use(express.static('public'));

app.get('/api/books', (req, res) => {
    const books = db.prepare('SELECT * FROM books').all();
    res.json(books);
})

app.post('/api/books', (req, res) => {
    const {title, pages }=req.body;
    const result = db.prepare('INSERT INTO books (title, pages) VALUES (?, ?)').run(title, pages);
    res.status(201).json({ id: result.lastInsertRowid, title, pages });
})

app.listen(3000, () => {
    console.log('Сервер запущен: http://localhost:3000');
})