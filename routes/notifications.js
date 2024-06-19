const express = require("express");
const {verifyToken } = require("../middleware/verify");
const { getAllNotifications } = require("../controllers/notifications");

const router = express.Router();

router.get("/getAllNotifications", verifyToken, getAllNotifications)



module.exports = router;