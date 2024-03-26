const { createOrder, getAllOrders, acceptOrder, rejectOrder } = require("../controllers/orders.js");
const express = require("express");
const {adminControl } = require("../middleware/verify");

const router = express.Router();

router.get("/getAllOrders", adminControl, getAllOrders)
router.put("/acceptOrder/:id", adminControl, acceptOrder)
router.put("/rejectOrder/:id", adminControl, rejectOrder)



module.exports = router