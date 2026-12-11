const express = require("express");

const app = express();

const PORT = 5000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to EventEase!");
});

app.listen(PORT, () => {
    console.log(`EventEase server running on port ${PORT}`);
});