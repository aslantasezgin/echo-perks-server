const { getAllCities, getCitiesFromCountry } = require("../controllers/cities");
const express = require("express");
const {verifyToken } = require("../middleware/verify");

const router = express.Router();

router.get("/getAllCities", verifyToken, getAllCities)
router.get("/getCitiesFromCountry/:id", verifyToken, getCitiesFromCountry)




module.exports = router;