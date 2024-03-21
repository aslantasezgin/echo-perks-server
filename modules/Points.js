const mongoose = require("mongoose");

const pointsSchema = mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  pointType:{
    type:Number,
    required:true
  },
  pointDescription:{
    type:String,
    required:true
  },
  pointDate:{
    type:Date,
    required:true
  }
});


module.exports = mongoose.model("Points", pointsSchema)