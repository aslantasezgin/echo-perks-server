const mongoose = require("mongoose");

const pointsSchema = mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  pointType:{
    type:String,
    required:true
  },
  pointDescription:{
    type:String,
    required:true
  },
  point:{
    type:String,
  },
  pointDate:{
    type:Date,
    required:true
  }
});


module.exports = mongoose.model("Points", pointsSchema)