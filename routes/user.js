const {
  updateUser,
  deleteUser,
  getAllUsers,
  getTeamUsers,
  getDetailUser,
  setPassiveUser,
} = require("../controllers/user.js");
const {
  adminControl,
  verifyUser,
  leadControl,
} = require("../middleware/verify.js");

const express = require("express");

const router = express.Router();

router.get("/getAllUsers", adminControl, getAllUsers);
router.get("/getTeamUsers/:teamId", leadControl, getTeamUsers);
router.get("/getUserDetail/:id", verifyUser, getDetailUser);
router.put("/updateUser/:id", verifyUser, updateUser);
router.put("/setPassiveUser/:id", verifyUser, setPassiveUser);
router.delete("/deleteUser:id", deleteUser);
router.put("/passiveUser/:id", setPassiveUser);

module.exports = router;
