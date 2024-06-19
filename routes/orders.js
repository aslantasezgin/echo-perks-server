const { createOrder, getAllOrders, acceptOrder, rejectOrder, getOrderDetail } = require("../controllers/orders.js");
const express = require("express");
const {adminControl } = require("../middleware/verify");

const router = express.Router();

router.get("/getAllOrders", adminControl, getAllOrders)
router.put("/acceptOrder/:id", adminControl, acceptOrder)
router.put("/rejectOrder/:id", adminControl, rejectOrder)
router.get("/getOrderDetail/:id", adminControl, getOrderDetail)



module.exports = router