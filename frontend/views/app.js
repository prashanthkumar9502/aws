
const express = require('express');
const app = express();

app.set('view engine', 'ejs');

// Use backend service name from Docker Compose
const URL = process.env.BACKEND_URL || 'http://backend:8000/api';

app.get('/', async (req, res) => {
    try {
        const response = await fetch(URL);

        const result = await response.json();

        console.log(result);

        res.render('index', { data: result.data });

    } catch (err) {
        console.error('Backend error:', err);
        res.status(500).send(err.message);
    }
});

app.listen(3000, '0.0.0.0', () => {
    console.log('Frontend running on port 3000');
});
