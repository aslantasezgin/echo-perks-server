const mongoose = require("mongoose");

const orderSchema = mongoose.Schema({
  user: {
    type: [],
    required: true,
  },
  orderDate: {
    type: String,
    required: true,
  },
  orderPrice: {
    type: String,
    required: true,
  },
  orderProduct:{
    type:[],
    required:true
  },
  orderStatus: {
    type: Number,
    required: true,
    default: 0
  },
});


module.exports = mongoose.model("Orders", orderSchema)