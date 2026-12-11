const express = require("express");

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Hello! Server is running.");
});

app.get("/users", (req, res) => {
    res.json({
        message: "Users fetched successfully",
        users: ["Gaurav", "Rahul", "Amit"]
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
