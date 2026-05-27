const { default: mongoose } = require("mongoose");

let taskSchema = new mongoose.Schema({
    title: String,
    description: String,
})

let TaskModel = mongoose.model("tasks", taskSchema);
module.exports = TaskModel
