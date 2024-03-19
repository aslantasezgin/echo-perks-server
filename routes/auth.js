const { register, login } = require("../controllers/auth.js");
const {
  verifyToken,
  verifyUser,
  adminControl,
} = require("../middleware/verify.js");
const express = require("express");

const router = express.Router();

router.post("/register", adminControl, register);
router.post("/login", login);

module.exports = router;
