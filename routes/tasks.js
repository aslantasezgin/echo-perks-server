

const express = require("express");
const { leadControl,  verifyToken } = require("../middleware/verify");
const { createTask, getAllTasks, getTaskDetail, updateTask } = require("../controllers/tasks");

const router = express.Router();

router.post("/createTask", leadControl, createTask)
router.get("/getAllTasks", verifyToken, getAllTasks)
router.get("/getTaskDetail/:id", verifyToken, getTaskDetail)
router.put("/updateTask/:id", verifyToken, updateTask)

module.exports = router;