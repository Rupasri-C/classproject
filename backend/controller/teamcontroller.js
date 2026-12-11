const Team = require("../models/team");
const User = require("../models/user");
const Task = require("../models/tasks");

const createTeam = async (req, res) => {
    try {
        const {
            team_name,
            team_leader,
            team_members,
            description
        } = req.body;

        if (
            !team_name ||
            !team_leader ||
            !Array.isArray(team_members) ||
            !description
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all details"
            });
        }

        const leader = await User.findById(team_leader);

        if (!leader || leader.role !== "user") {
            return res.status(404).json({
                success: false,
                message: "Team leader not found"
            });
        }

        const members = await User.find({
            _id: { $in: team_members },
            role: "user"
        });

        if (members.length !== team_members.length) {
            return res.status(404).json({
                success: false,
                message: "Some team members are invalid"
            });
        }

        const team = new Team({
            team_id: "TEAM-" + Date.now(),
            team_name,
            team_leader,
            team_members,
            description
        });

        await team.save();

        res.status(201).json({
            success: true,
            message: "Team created successfully",
            data: team
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getAllTeams = async (req, res) => {
    try {
        const teams = await Team.find()
            .populate("team_leader", "name email")
            .populate("team_members", "name email");

        res.status(200).json({
            success: true,
            data: teams
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const updateTeam = async (req, res) => {
    try {
        const {
            team_id,
            team_name,
            team_leader,
            team_members,
            description
        } = req.body;

        const team = await Team.findOne({ team_id });

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        team.team_name = team_name;
        team.team_leader = team_leader;
        team.team_members = team_members;
        team.description = description;

        await team.save();

        res.status(200).json({
            success: true,
            message: "Team updated successfully",
            data: team
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const deleteTeam = async (req, res) => {
    try {
        const { team_id } = req.params;

        const team = await Team.findOneAndDelete({ team_id });

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {createTeam, getAllTeams, updateTeam, deleteTeam};