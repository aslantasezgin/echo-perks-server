const { register, login } = require("../controllers/auth.js");
const {
  verifyToken,
  verifyUser,
  adminControl,
} = require("../middleware/verify.js");
const multer = require('multer');
const express = require("express");

const router = express.Router();
const upload = multer({ dest: 'public/images' }); 

router.post("/register", adminControl, upload.single('img'), register);
router.post("/login", login);

module.exports = router;
