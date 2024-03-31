const { createPosition, getAllPositions, updatePosition } = require("../controllers/positions.js");
const express = require("express");
const { adminControl } = require("../middleware/verify.js");
const router = express.Router();

router.post("/createPosition", adminControl, createPosition)
router.get("/getAllPositions", adminControl, getAllPositions)
router.put("/updatePosition/:id", adminControl, updatePosition)

module.exports = router;