const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const compression = require("compression");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");

dotenv.config();

const connectDB = require("./config/db");


connectDB();
const mongoose = require("mongoose");

mongoose.connection.once("open", () => {
    console.log("Connected Database:", mongoose.connection.name);
});

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());

app.use(helmet());
app.use(morgan("dev"));
app.use(compression());
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

// Test Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        project: "NoteFlow AI",
        message: "Backend is Running Successfully 🚀"
    });
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});