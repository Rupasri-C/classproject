const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({

    task_id: {
        type: String,
        unique: true,
        required: true
    },

    admin_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    team_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team",
        required: true
    },

    project_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project",
        required: true
    },

    description: {
    type: String,
    required: true
},

deadline: {
    type: Date,
    required: true
}

}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);