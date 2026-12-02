const express = require("express")
const router = express.Router();
console.log("User routes loaded");

const {registerUser, loginUser,getusers} = require("../controller/usercontroller")

const authmiddleware=require("../middleware/authmiddleware");
const authorizedrole=require("../middleware/rolemiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/getusers", 
    authmiddleware,
    authorizedrole("admin"),
    getusers
);

module.exports = router;
