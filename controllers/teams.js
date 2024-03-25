const Teams = require("../modules/Teams.js");

const createTeam = async (req, res, next) => {
  try {
    const teams = await Teams.create(req.body);
    return res
      .status(200)
      .json({ isSuccess: true, message: "Teams created successfully.", teams });
  } catch (error) {
    return res.status(500).json({ isSuccess: false, error: error });
  }
};

const getAllTeams = async (rqe, res, next) => {
  try {
    const teams = await Teams.find();
    return res.status(200).json({ isSuccess: true, teams });
  } catch (error) {
    return res.status(500).json({ isSuccess: false, error: error });
  }
};

const updateTeam = async (req, res, next) => {
  const { id } = req.params;
  try {
    const teams = await Teams.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true }
    );
    console.log(req.body)
   return res.status(200).json({
      isSuccess: true,
      message: "Teams updated successfully.",
      teams,
    });
  } catch (error) {
   return res.status(500).json({
      isSuccess: false,
      error: error,
    });
  }
};

module.exports = { createTeam, getAllTeams, updateTeam };
