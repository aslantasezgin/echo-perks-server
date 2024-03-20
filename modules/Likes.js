const mongoose = require("mongoose");

const likesSchema = new mongoose.Schema({
  postId: {
    type: mongoose.Schema.ObjectId,
    required: true,
  },
  userId:{
   type:mongoose.Schema.ObjectId,
   required:true,
  }
});


module.exports = mongoose.model("Likes", likesSchema)