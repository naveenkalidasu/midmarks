const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const studentRoutes = require("./routes/studentRoutes");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public"))); // Serve index.html, student.html, etc.

// 🔗 MongoDB Atlas Connection
mongoose.connect(
    "mongodb+srv://naveenkalidasu:hhh@cluster0.wjf8b92.mongodb.net/student",
    { useNewUrlParser: true, useUnifiedTopology: true }
)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.log("❌ MongoDB Error:", err));

// Routes
app.use("/api/students", studentRoutes);

// ✅ Serve admin.html only when accessed via password check (frontend handles password)
app.get("/admin", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "admin.html"));
});

// Serve student.html
app.get("/student", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "student.html"));
});

// Default route -> index.html
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
