const {createTeam, getAllTeams, updateTeam, addLeadToTeam, getTeamDetail} = require("../controllers/teams.js")
const express = require("express");
const { adminControl } = require("../middleware/verify.js");
const router = express.Router();

router.post("/createTeam", adminControl, createTeam)
router.get("/getAllTeams", adminControl, getAllTeams)
router.get("/getTeamDetail/:id", adminControl, getTeamDetail)
router.put("/updateTeam/:id", adminControl, updateTeam)
router.put("/addLeadToTeam/:id", adminControl, addLeadToTeam)

module.exports = router;