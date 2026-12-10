const express = require("express");
const router = express.Router();

const { createTask } = require("../controller/taskscontroller");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post(
    "/create",
    authmiddleware,
    authorizedrole("admin"),
    createTask
);

module.exports = router;