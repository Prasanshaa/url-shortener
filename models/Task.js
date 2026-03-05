const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
    title: String,
    description: String,
    category: String,
    status: {
        type: String,
        enum: ["shared", "pending"],
        default: "pending"
    }
}, { timestamps: true });

module.exports = mongoose.model("Task", TaskSchema);