const express = require("express");

const app = express();

app.use(express.json());

const userRoutes = require("./routes/userRoutes");

app.use(userRoutes);

app.get("/", (req, res) => {
    res.send("GreenSteps Backend Running");
});

app.get("/test", (req, res) => {
    res.json({
        message: "API is working"
    });
});

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});