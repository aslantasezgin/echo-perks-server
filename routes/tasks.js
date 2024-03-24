

const express = require("express");
const { leadControl, adminControl, verifyToken } = require("../middleware/verify");
const { createTask, getAllTasks, getTaskDetail } = require("../controllers/tasks");

const router = express.Router();

router.post("/createTask", leadControl, createTask)
router.get("/getAllTasks", adminControl, getAllTasks)
router.get("/getTaskDetail/:id", verifyToken, getTaskDetail)

module.exports = router;