const { addPoint, getUserPointHistory } = require("../controllers/point");
const express = require("express");
const {adminControl } = require("../middleware/verify");

const router = express.Router();

router.post("/addPoint/:id", adminControl, addPoint)
router.get("/getUserPointHistory/:id", adminControl, getUserPointHistory)




module.exports = router;