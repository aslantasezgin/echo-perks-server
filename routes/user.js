const {
  updateUser,
  deleteUser,
  detailUser,
  getAllUsers,
  getTeamUsers,
  getDetailUser,
} = require("../controllers/user.js");
const {
  adminControl,
  verifyUser,
  leadControl,
} = require("../middleware/verify.js");

const express = require("express");

const router = express.Router();

router.get("/getAllUsers", adminControl, getAllUsers);
router.get("/getTeamUsers", leadControl, getTeamUsers);
router.get("/detailUser:id", verifyUser, getDetailUser);
router.put("/updateUser:id", verifyUser, updateUser);
router.delete("/deleteUser:id", deleteUser);

module.exports = router;
