const { createOrder, getAllOrders } = require("../controllers/orders.js");
const express = require("express");
const {adminControl } = require("../middleware/verify");

const router = express.Router();

router.get("/getAllOrders", adminControl, getAllOrders)



module.exports = router