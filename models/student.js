const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    regdNo: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    marks: {
        FLAT: { type: Number, min: 0, max: 30, default: null },
        CN: { type: Number, min: 0, max: 30, default: null },
        AOR: { type: Number, min: 0, max: 30, default: null },
        AI: { type: Number, min: 0, max: 30, default: null },
        DWDM: { type: Number, min: 0, max: 30, default: null },
    }
});

module.exports = mongoose.model("Student", studentSchema);
