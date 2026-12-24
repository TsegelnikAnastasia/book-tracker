const express = require('express');
const app = express();
app.get('/api/books', (req, res) => {
    res.json([{
        title: 'Дюна',
        pages: 45
    }]);
})

app.listen(3000, () => {
    console.log('Сервер запущен: http://localhost:3000');
})