const Tasks = require("../modules/Tasks.js");
const User = require("../modules/User.js");
const {
  getUserIdWithToken,
  getUserTypeWithToken,
} = require("../utils/getUserIdWithToken.js");

const createTask = async (req, res, next) => {
  try {
    const { point } = req.body;

    const leadId = getUserIdWithToken(req.cookies.token);
    const lead = await User.findById(leadId);
    const leadPoint = lead.point;

    if (leadPoint == null || leadPoint == undefined) {
      return res.status(400).json({
        isSuccess: false,
        error:
          "We cannot access your points at the moment. Please try again later.",
      });
    } else if (leadPoint < point) {
      return res
        .status(400)
        .json({ isSuccess: false, error: "You don't have enough points." });
    }
    const taskData = { ...req.body, leadId };

    const task = await Tasks.create(taskData);
    res
      .status(200)
      .json({ isSuccess: true, message: "Task created successfully.", task });
  } catch (error) {
    res.status(500).json({ isSuccess: false, error: error });
  }
};

const getAllTasks = async (req, res, next) => {
  try {
    const userType = getUserTypeWithToken(req.cookies.token);
    const userId = getUserIdWithToken(req.cookies.token);
    const leadId = getUserIdWithToken(req.cookies.token);
    console.log(userType)

    if (userType == 1) {
      const tasks = await Tasks.find();
      return res.status(200).json({ isSuccess: true, tasks });

    } else if (userType == 2) {
      const tasks = await Tasks.find({ leadId: leadId });
      return res.status(200).json({ isSuccess: true, tasks });

    } else {
      const tasks = await Tasks.find({ userId: userId });
      return res.status(200).json({ isSuccess: true, tasks });

    }
  } catch (error) {
    return res.status(400).json({ isSuccess: false, error: error });
  }
};

// const getLeadTasks = async (req, res, next) => {
//   try {
//     const leadId = getUserIdWithToken(req.cookies.token);
//   } catch (error) {
//     return res.status(400).json({ isSuccess: false, error: error });
//   }
// };

// const getUserTasks = async (req, res, next) => {
//   try {

//     return res.status(200).json({ isSuccess: true, tasks });
//   } catch (error) {
//     return res.status(400).json({ isSuccess: false, error: error });
//   }
// };

module.exports = { createTask, getAllTasks };
