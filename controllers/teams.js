const Teams = require("../modules/Teams.js");
const User = require("../modules/User.js");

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

const getAllTeams = async (req, res, next) => {
  try {
    const teams = await Teams.find();
    return res.status(200).json({ isSuccess: true, teams });
  } catch (error) {
    return res.status(500).json({ isSuccess: false, error: error });
  }
};

const getTeamDetail = async (req, res, next) => {
  const { id } = req.params;
  try {
    const teams = await Teams.find({ _id: id });
    return res.status(200).json({ isSuccess: true, teams });
  } catch {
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

const addLeadToTeam = async (req, res, next) => {
  const { id } = req.params;
  const { teamLeadId } = req.body;
  try {
    const oldTeamLead = await Teams.findById(id);
    const teamsLead = await Teams.find({ teamLeadId: oldTeamLead.teamLeadId });
    if (oldTeamLead && teamsLead.length <= 1) {
      oldUser = await User.findByIdAndUpdate(oldTeamLead.teamLeadId, {
        $set: { userType: 0 },
      });
    }

    const user = await User.findOne({ _id: teamLeadId });

    const teams = await Teams.findByIdAndUpdate(
      id,
      { $set: { teamLeadFullName: user.fullname, teamLeadId: teamLeadId } },
      { new: true }
    );

    if (user.userType != 1) {
      const lead = await User.findByIdAndUpdate(teamLeadId, {
        $set: { userType: 2 },
      });
    }

    return res.status(200).json({
      isSuccess: true,
      message: "Lead saved successfully.",
      teams,
    });
  } catch (error) {
    return res.status(500).json({
      isSuccess: false,
      error: error,
    });
  }
};

const deleteTeam = async (req, res, next) => {
  const { id } = req.params;
  try {

    const oldTeamLead = await Teams.findById(id);
    const teamsLead = await Teams.find({ teamLeadId: oldTeamLead.teamLeadId });
    if (oldTeamLead && teamsLead.length <= 1) {
      oldUser = await User.findByIdAndUpdate(oldTeamLead.teamLeadId, {
        $set: { userType: 0 },
      });
      console.log(oldUser.userType)
    }

    const teams = await Teams.findByIdAndDelete(id);
    return res.status(200).json({
      isSuccess: true,
      message: "Teams deleted successfully.",
      teams,
    });
  } catch (error) {
    return res.status(500).json({
      isSuccess: false,
      error: error,
    });
  }
};

module.exports = {
  createTeam,
  getAllTeams,
  updateTeam,
  addLeadToTeam,
  getTeamDetail,
  deleteTeam
};
