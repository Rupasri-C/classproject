const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({

    project_id: {
        type: String,
        unique: true,
        required: true
    },

    project_name: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    team_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team",
        required: true
    },

    start_date: {
        type: Date,
        required: true
    },

    deadline: {
        type: Date,
        required: true
    },

    status: {
        type: String,
        enum: ["Not Started", "In Progress", "Completed", "On Hold"],
        default: "Not Started"
    },

    admin_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model("Project", projectSchema);