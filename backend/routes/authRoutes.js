const express = require("express")
const router = express.Router();
console.log("user routes loaded");

const {registerUser, loginUser} = require("../controller/authcontroller")

router.post("/register", registerUser);
router.post("/login", loginUser);


module.exports = router;
