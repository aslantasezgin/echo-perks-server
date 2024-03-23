

const express = require("express");
const { leadControl, adminControl } = require("../middleware/verify");
const { createTask, getAllTasks } = require("../controllers/tasks");

const router = express.Router();

router.post("/createTask", leadControl, createTask)
router.get("/getAllTasks", adminControl, getAllTasks)


module.exports = router;