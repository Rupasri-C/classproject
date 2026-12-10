const express = require("express");
const router = express.Router();

const {createProject,getAllProjects,updateProject,deleteProject} = require("../controller/projectcontroller");

const authMiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/create", authMiddleware, authorizedrole("admin"), createProject);

router.get("/getallprojects", authMiddleware, authorizedrole("admin"), getAllProjects);

router.patch("/update", authMiddleware, authorizedrole("admin"), updateProject);

router.delete("/delete/:project_id", authMiddleware, authorizedrole("admin"), deleteProject);

module.exports = router;