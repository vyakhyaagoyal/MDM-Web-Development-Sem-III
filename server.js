const express = require('express');
const app = express();

console.log("Updated server is loaded");

// Home route
app.get('/', (req, res) => {
    res.send(" Home Page");
});

// Welcome route
app.get('/welcome', (req, res) => {
    console.log("Welcome route called");
    res.send("Welcome Student!");
});

app.listen(5000, function() {
    console.log("Server running on http://localhost:5000");
});