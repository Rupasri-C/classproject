const express = require("express")
const router = express.Router();

const {getusers, getuserbyid, updateuserprofile, 
uploadProfilePhoto, getProfilePhoto, getMyDashboard} = require("../controller/usercontroller");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const upload = require("../middleware/uploadmiddleware");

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
);

router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);

router.get(
  "/get-profile-photo",
  authmiddleware,
  getProfilePhoto
);

router.get(
  "/mydashboard",
  authmiddleware, 
  getMyDashboard
);

module.exports = router;
