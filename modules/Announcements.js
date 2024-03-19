const mongoose = require("mongoose");

const announcementsSchema = new mongoose.Schema(
  {
    img: {
      type: String,
    },
    title:{
     type:String,
     required: true
    },
    description:{
     type:String,
     required:true   
    },
    slug:{
     type:String,
     required:true   
    }

  },
  { timestamps: true }
);

module.exports = mongoose.model("Announcements", announcementsSchema);
