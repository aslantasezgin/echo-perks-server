const { getAllCountries } = require("../controllers/countries");
const express = require("express");
const {verifyToken } = require("../middleware/verify");

const router = express.Router();

router.get("/getAllCountries", verifyToken, getAllCountries)




module.exports = router;