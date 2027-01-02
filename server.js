
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send('Hello, World! from vedant');
});
app.get('/health', (req, res) => {
    res.send('login api working');
});
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
