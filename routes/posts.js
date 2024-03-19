const { getAllPosts } = require("../controllers/posts");
const express = require("express");
const {verifyToken } = require("../middleware/verify");

const router = express.Router();

router.get("/getAllPosts", verifyToken, getAllPosts)



module.exports = router