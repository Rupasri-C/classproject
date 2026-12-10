const express = require("express");
const router = express.Router();

const {
    createTeam,
    getAllTeams,
    updateTeam,
    deleteTeam
} = require("../controller/teamcontroller");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/create", authmiddleware, authorizedrole("admin"), createTeam);

router.get("/getallteams", authmiddleware, authorizedrole("admin"), getAllTeams);

router.patch("/update", authmiddleware, authorizedrole("admin"), updateTeam);

router.delete("/delete/:team_id", authmiddleware, authorizedrole("admin"), deleteTeam);

module.exports = router;