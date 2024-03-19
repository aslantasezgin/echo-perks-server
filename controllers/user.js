const User = require("../modules/User.js");

const updateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res
      .status(200)
      .json({ isSuccess: true, message: "User Update Successful" });
  } catch (error) {
    res.status(400).json({ isSuccess: false, message: error });
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    res
      .status(200)
      .json({ isSuccess: true, message: "User Delete Successful" });
  } catch (error) {
    res.status(400).json({ isSuccess: false, message: error });
  }
};

const getDetailUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    res.status(200).json({ isSuccess: true, user });
  } catch (error) {
    res.status(400).json({ isSuccess: false, message: error });
  }
};

const getAllUsers = async (req, res, next) => {
  try {
    const user = await User.find();
    res.status(200).json({ isSuccess: true, user });
  } catch (error) {
    res.status(400).json({ isSuccess: false, message: error });
  }
};

const getTeamUsers = async (req, res, next) => {
  try {
    const user = await User.find();
    res.status(200).json({ isSuccess: true, user });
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
};
