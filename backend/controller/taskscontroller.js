const Task = require("../models/tasks");
const User = require("../models/user");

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

module.exports = { createTask };