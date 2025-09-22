const express = require("express");
const Student = require("../models/student");
const router = express.Router();

// ➤ Add or Update student
router.post("/add", async (req, res) => {
    try {
        const { regdNo, name, marks } = req.body;

        // validate marks (0–30)
        for (let subject in marks) {
            if (marks[subject] != null && (marks[subject] < 0 || marks[subject] > 30)) {
                return res.status(400).json({ success: false, error: "Marks must be between 0 and 30" });
            }
        }

        const student = await Student.findOneAndUpdate(
            { regdNo },
            { name, marks },
            { upsert: true, new: true }
        );
        res.json({ success: true, message: "Student marks saved/updated!", student });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
});

// ➤ Get student by regdNo
router.get("/student/:regdNo", async (req, res) => {
    try {
        const student = await Student.findOne({ regdNo: req.params.regdNo });
        if (!student) return res.status(404).json({ success: false, message: "Not Found" });
        res.json(student);
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// ➤ Admin: Get all students
router.get("/all", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// ➤ Delete student (Admin)
router.delete("/delete/:regdNo", async (req, res) => {
    try {
        const result = await Student.findOneAndDelete({ regdNo: req.params.regdNo });
        if (!result) return res.status(404).json({ success: false, message: "Student not found" });
        res.json({ success: true, message: "Student deleted successfully" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;
