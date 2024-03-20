const { addLike, disLike, getAllLikes } = require("../controllers/likes");
const express = require("express");
const {verifyToken } = require("../middleware/verify");

const router = express.Router();

router.get("/getAllLikes", verifyToken, getAllLikes)
router.post("/addLike", verifyToken, addLike)
router.delete("/disLike/:id", verifyToken, disLike)



module.exports = router;