const express = require("express");
const router = express.Router();

const { createTask , getAllTasks, getMyTasks, updateTask, deleteTask} = require("../controller/taskscontroller");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post(
    "/create",
    authmiddleware,
    authorizedrole("admin"),
    createTask
);

router.get(
    "/getalltasks", 
    authmiddleware, 
    authorizedrole("admin"), 
    getAllTasks
);

router.get(
    "/mytasks",
    authmiddleware,
    getMyTasks
);

router.delete(
    "/delete/:task_id",
    authmiddleware,
    authorizedrole("admin"),
    deleteTask
);

router.patch(
    "/update", 
    authmiddleware, 
    authorizedrole("admin"), 
    updateTask
);

module.exports = router;