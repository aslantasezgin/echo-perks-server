const {createTeam, getAllTeams, updateTeam} = require("../controllers/teams.js")
const express = require("express");
const { adminControl } = require("../middleware/verify.js");
const router = express.Router();

router.post("/createTeam", adminControl, createTeam)
router.get("/getAllTeams", adminControl, getAllTeams)
router.put("/updateTeam/:id", adminControl, updateTeam)

module.exports = router;