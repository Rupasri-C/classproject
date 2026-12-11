const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema({

    team_id: {
        type: String,
        unique: true,
        required: true
    },

    team_name: {
        type: String,
        required: true
    },

    team_leader: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    team_members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    
    description: {
        type: String,
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model("Team", teamSchema);