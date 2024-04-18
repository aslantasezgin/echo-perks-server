const User = require("../modules/User.js");
const Teams = require("../modules/Teams.js");
const Positions = require("../modules/Positions.js");
const cloudinary = require("cloudinary").v2;
const { getUserIdWithToken } = require("../utils/getUserIdWithToken.js");

const updateUser = async (req, res, next) => {
  const { id } = req.params;
  const { username, password, email, img, phoneNumber, teamId, positionId } =
    req.body;
  try {
    const mailControl = await User.findOne({ email });
    const usernameControl = await User.findOne({ username });
    const phoneControl = await User.findOne({ phoneNumber });
    const team = await Teams.findOne({ _id: teamId });
    const position = await Positions.findOne({ _id: positionId });
    if (usernameControl && usernameControl._id.toString() !== id) {
      return res.status(200).json({
        isSuccess: false,
        message: "There is a user belonging to this username.",
      });
    }

    if (password) {
      if (password.length < 6) {
        return res.status(400).json({
          isSuccess: false,
          message: "Password must be at least 6 characters long.",
        });
      }
    }

    if (mailControl && mailControl._id.toString() !== id) {
      return res.status(200).json({
        isSuccess: false,
        message: "There is a user belonging to this email.",
      });
    }

    if (img) {
      const isCreateImg = await cloudinary.uploader.upload(img, {
        folder: "users",
      });
    }
    if (phoneControl && usernameControl._id.toString() !== id) {
      return res.status(200).json({
        isSuccess: false,
        message: "There is a user belonging to this phone number.",
      });
    }

    const user = await User.findByIdAndUpdate(
      id,
      {
        $set: req.body,
        positionName: position.positionName,
        teamName: team.teamName,
      },
      { new: true }
    );
    res.status(200).json({
      isSuccess: true,
      user,
      message: "User update successful.",
    });
  } catch (error) {
    res.status(500).json({
      isSuccess: false,
      message: "An error occurred. Please try again later.",
    });
    console.log(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    res
      .status(200)
      .json({ isSuccess: true, message: "User Delete Successful" });
  } catch (error) {
    res.status(200).json({ isSuccess: false, message: error });
  }
};

const getDetailUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    res.status(200).json({ isSuccess: true, user });
  } catch (error) {
    res.status(400).json({ isSuccess: false, error: error });
  }
};

const getAllUsers = async (req, res, next) => {
  try {
    const user = await User.find({ isPassive: false });
    res.status(200).json({ isSuccess: true, user });
  } catch (error) {
    res.status(400).json({ isSuccess: false, message: error });
  }
};

const getTeamUsers = async (req, res, next) => {
  try {
    const leadId = getUserIdWithToken(req.cookies.token);
    const user = await User.findOne({ _id: leadId });
    const teamUsers = await User.find({teamId: user.teamId });
    res.status(200).json({ isSuccess: true, users: teamUsers });
  } catch (error) {
    res.status(400).json({ isSuccess: false, message: error });
    console.log(error);
  }
};

const setPassiveUser = async (req, res, next) => {
  const { id } = req.params;
  try {
    const user = await User.findByIdAndUpdate(
      id,
      { $set: { isPassive: true } },
      { new: true }
    );
    res
      .status(200)
      .json({
        isSuccess: true,
        users: user,
        message: "The user has been deactivated.",
      });
  } catch (error) {
    res.status(400).json({ isSuccess: false, message: error });
  }
};

module.exports = {
  updateUser,
  deleteUser,
  getDetailUser,
  getAllUsers,
  getTeamUsers,
  setPassiveUser,
};
