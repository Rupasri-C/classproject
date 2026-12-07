const express = require("express")
const router = express.Router();
const {getusers,getuserbyid, updateuserprofile} = require("../controller/usercontroller")

const authmiddleware=require("../middleware/authmiddleware");
const authorizedrole=require("../middleware/rolemiddleware");

router.get("/getusers", 
    authmiddleware,
    authorizedrole("admin"),
    getusers
);

router.get("/getuserbyid", 
    authmiddleware,
    getuserbyid
);

router.patch("/updateduser",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
)
module.exports = router;
