const Task = require("../models/tasks");
const User = require("../models/user");
const Team = require("../models/team");
const Project = require("../models/project");
const createTask = async (req, res) => {

    try {

        const { user_id, description } = req.body;

        if (!user_id || !description) {
            return res.status(400).json({
                success: false,
                message: "Please provide user ID and description"
            });
        }

        const user = await User.findById(user_id);

        if (!user || user.role !== "user") {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const task = new Task({

            task_id: "TASK-" + Date.now(),

            admin_id: req.user.id,

            user_id: user_id,

            description: description

        });

        await task.save();

        res.status(201).json({
            success: true,
            message: "Task allocated successfully",
            task: task
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

//admin
const getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find()
            .populate("admin_id", "name email")
            .populate("user_id", "name email")
            .populate("team_id", "team_name team_id")
            .populate("project_id", "project_name");

        res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            data: tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
//user
const getMyTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            user_id: req.user.id
        })
            .populate("admin_id", "name email")
            .populate("team_id", "team_name")
            .populate("project_id", "project_name");

        res.status(200).json({
            success: true,
            message: "Your tasks fetched successfully",
            data: tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteTask = async (req, res) => {
    try {
        const { task_id } = req.params;

        const task = await Task.findOneAndDelete({ task_id });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateTask = async (req, res) => {
    try {
        const { task_id, description } = req.body;

        const task = await Task.findOne({ task_id });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        task.description = description;
        await task.save();

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { createTask , getAllTasks, getMyTasks, updateTask, deleteTask};