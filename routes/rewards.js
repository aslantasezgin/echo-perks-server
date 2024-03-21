const {createReward, updateReward, deleteReward, getAllRewards, getRewardsDetail, earnReward} = require("../controllers/rewards.js")
const express = require("express");
const { adminControl, verifyToken } = require("../middleware/verify");

const router = express.Router();

router.get("/getAllRewards", verifyToken, getAllRewards)
router.get("/getRewardDetail/:id", verifyToken, getRewardsDetail)
router.post("/createReward", adminControl, createReward)
router.put("/setReward/:id", adminControl, updateReward)
router.delete("/deleteReward/:id", adminControl, deleteReward)
router.post("/earnReward/:id", verifyToken, earnReward)



module.exports = router