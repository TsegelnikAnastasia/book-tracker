const express = require('express');
const app = express();
app.use(express.json());

let books = [
    {title: 'Дюна', pages: 45}
];

app.get('/api/books', (req, res) => {
    res.json(books);
})

app.post('/api/books', (req, res) => {
    const newBook=req.body;
    books.push(newBook);
    res.status(201).json(newBook);
})

app.listen(3000, () => {
    console.log('Сервер запущен: http://localhost:3000');
})