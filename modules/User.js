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
    positionId: {
      type: Number,
      required: true,
    },
    positionName: {
      type: String,
      required: true,
    },
    teamId: {
      type: Number,
      required: true,
    },
    teamName: {
      type: String,
      required: true,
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
      required: true,
    },
    cityId: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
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
    userRewards:{
      type:[String],
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
