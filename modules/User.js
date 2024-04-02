const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    img: {
      type: String,
    },
    fullname: {
      type: String,
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    phoneNumber:{
      type:String,
      required: true
    },
    positionId: {
      type: String,
      required: true,
    },
    positionName: {
      type: String,
    },
    teamId: {
      type: String,
      required: true,
    },
    teamName: {
      type: String,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    countryId: {
      type: String,
    },
    cityId: {
      type: String,
    },
    address: {
      type: String,
    },
    birthday: {
      type: Date,
      required: true,
    },
    gender: {
      type: Number,
      required: true,
    },
    point: {
      type: Number,
      default: 0,
    },
    spentPoint: {
      type: Number,
      default: 0,
    },
    earnPoint: {
      type: Number,
      default: 0,
    },
    userType: {
      type: Number,
      default: 0,
      required: true,
    },
    isPassive:{
      type:Boolean,
      default: false
    },
    userRewards:{
      type:[String],
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
