const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;
const mongoUri = 'mongodb://127.0.0.1:27017/studentapp';

mongoose.connect(mongoUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const db = mongoose.connection;
db.on('error', error => console.error('MongoDB connection error:', error));
db.once('open', () => console.log('Connected to MongoDB'));

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.options('/api/students', (req, res) => {
    res.sendStatus(200);
});

app.options('/api/students/:id', (req, res) => {
    res.sendStatus(200);
});

app.use('/api/students', require('./routes/students'));

app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ message: 'Invalid JSON payload' });
    }
    next(err);
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
    console.log(`Student app listening at http://localhost:${port}`);
});

