const express = require("express");
const {verifyToken } = require("../middleware/verify");
const { createMessage, getMessages } = require("../controllers/messages");

const router = express.Router();

router.post("/createMessage", verifyToken, createMessage)
router.get("/getMessages/:id", verifyToken, getMessages)



module.exports = router;