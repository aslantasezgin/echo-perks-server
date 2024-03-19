const {createAnnouncement, updateAnnouncement, deleteAnnouncement, getAllAnnouncements, getAnnouncementDetail} = require("../controllers/announcements")
const express = require("express");
const { adminControl, verifyToken } = require("../middleware/verify");

const router = express.Router();

router.get("/getAllAnnouncements", verifyToken, getAllAnnouncements)
router.get("/getAnnouncementDetail/:id", verifyToken, getAnnouncementDetail)
router.post("/createAnnouncement", adminControl, createAnnouncement)
router.put("/setAnnouncement/:id", adminControl, updateAnnouncement)
router.delete("/deleteAnnouncement/:id", adminControl, deleteAnnouncement)



module.exports = router