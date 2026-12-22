
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const resourceRoutes = require("./routes/resourceRoutes");
app.use("/api/resources", resourceRoutes);

app.get("/", (req, res) => {
    res.send("Women Support Portal Backend is Running!");
});

const PORT = process.env.PORT || 5001;

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 15000
        });

        console.log("MongoDB Connected Successfully!");
        console.log("Database:", mongoose.connection.name);

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("MongoDB Connection Error:", error.message);
    }
}

startServer();

module.exports = app;
