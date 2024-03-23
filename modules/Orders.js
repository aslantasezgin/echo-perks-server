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
  }
});


module.exports = mongoose.model("Orders", orderSchema)