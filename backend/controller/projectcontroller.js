const Project = require("../models/project");
const Team = require("../models/team");
const User = require("../models/user");
const Task = require("../models/tasks");

const createProject = async (req, res) => {
    try {

        const {
            project_name,
            description,
            team_id,
            start_date,
            deadline,
            status,
            tasks
        } = req.body;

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

        if (!Array.isArray(tasks) || tasks.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please assign tasks to team members"
            });
        }

        const teamUserIds = [
            team.team_leader.toString(),
            ...team.team_members.map(member => member.toString())
        ];

        for (const task of tasks) {

    if (
        !task.user_id ||
        !task.description ||
        !task.deadline ||
        !teamUserIds.includes(task.user_id.toString())
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid task assignment"
        });
    }

    if (
        new Date(task.deadline) < new Date(start_date) ||
        new Date(task.deadline) > new Date(deadline)
    ) {
        return res.status(400).json({
            success: false,
            message: "Task deadline must be within project timeline"
        });
    }
}

        const assignedUserIds = tasks.map(task => task.user_id.toString());

        if (new Set(assignedUserIds).size !== assignedUserIds.length) {
            return res.status(400).json({
                success: false,
                message: "A member cannot receive duplicate task entries"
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

        for (const task of tasks) {

            const newTask = new Task({
                task_id: "TASK-" + Date.now() + "-" + Math.floor(Math.random() * 10000),
                admin_id: req.user.id,
                user_id: task.user_id,
                team_id,
                project_id: project._id,
                description: task.description,
deadline: task.deadline
            });

            await newTask.save();
        }

        res.status(201).json({
            success: true,
            message: "Project created and tasks assigned successfully",
            data: project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get all projects
const getAllProjects = async (req, res) => {
    try {

        const projects = await Project.find()
            .populate({
                path: "team_id",
                select: "team_name team_leader team_members",
                populate: [
                    {
                        path: "team_leader",
                        select: "name email"
                    },
                    {
                        path: "team_members",
                        select: "name email"
                    }
                ]
            });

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


// Update project
const updateProject = async (req, res) => {
    try {

        const {
            project_id,
            project_name,
            description,
            team_id,
            start_date,
            deadline,
            status
        } = req.body;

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

        if (
            start_date &&
            deadline &&
            new Date(deadline) < new Date(start_date)
        ) {
            return res.status(400).json({
                success: false,
                message: "Deadline cannot be before start date"
            });
        }

        const updatedProject = await Project.findOneAndUpdate(
            { project_id },
            {
                project_name,
                description,
                team_id,
                start_date,
                deadline,
                status
            },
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


// Delete project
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


module.exports = {
    createProject,
    getAllProjects,
    updateProject,
    deleteProject
};