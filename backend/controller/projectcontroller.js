const Project = require("../models/project");
const Team = require("../models/team");

const createProject = async (req, res) => {
    try {
        const { project_name, description, team_id, start_date, deadline, status } = req.body;

        if (!project_name || !description || !team_id || !start_date || !deadline) {
            return res.status(400).json({
                success: false,
                message: "All required fields must be provided"
            });
        }

        const team = await Team.findById(team_id);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        if (new Date(deadline) < new Date(start_date)) {
            return res.status(400).json({
                success: false,
                message: "Deadline cannot be before start date"
            });
        }

        const project = new Project({
            project_id: "PROJECT-" + Date.now(),
            project_name,
            description,
            team_id,
            start_date,
            deadline,
            status,
            admin_id: req.user.id
        });

        await project.save();

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            data: project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const getAllProjects = async (req, res) => {
    try {
        const projects = await Project.find()
            .populate("team_id", "team_name team_leader");

        res.status(200).json({
            success: true,
            data: projects
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const updateProject = async (req, res) => {
    try {
        const { project_id, project_name, description, team_id, start_date, deadline, status } = req.body;

        const project = await Project.findOne({ project_id });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        if (team_id) {
            const team = await Team.findById(team_id);

            if (!team) {
                return res.status(404).json({
                    success: false,
                    message: "Team not found"
                });
            }
        }

        const updatedProject = await Project.findOneAndUpdate(
            { project_id },
            { project_name, description, team_id, start_date, deadline, status },
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: "Project updated successfully",
            data: updatedProject
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const deleteProject = async (req, res) => {
    try {
        const { project_id } = req.params;

        const project = await Project.findOneAndDelete({ project_id });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {createProject,getAllProjects,updateProject,deleteProject};