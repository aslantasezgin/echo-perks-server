const Points = require("../modules/Points.js");
const Tasks = require("../modules/Tasks.js");
const User = require("../modules/User.js");
const {
  getUserIdWithToken,
  getUserTypeWithToken,
} = require("../utils/getUserIdWithToken.js");
const { sendMail, taskTemplate, taskUpdateTemplate } = require("../utils/mail.js");
const { createNotification } = require("./notifications.js");

const createTask = async (req, res, next) => {
  try {
    const { point, userId, description } = req.body;

    const leadId = getUserIdWithToken(req.cookies.token);
    const lead = await User.findById(leadId);
    const leadPoint = lead.point;
    const user = await User.findById(userId);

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

    const task = await Tasks.create({...taskData, userFullname: user.fullname});
    res
      .status(200)
      .json({ isSuccess: true, message: "Task created successfully.", task });

    const mailTemplate = taskTemplate("You Have A New Task!", description);
    await sendMail(user.email, "You Have A New Task", mailTemplate);
    const taskNotification = await createNotification(userId, "You Have A New Task", `There is a new task assigned to you. Please check your task list.` )  

  } catch (error) {
    res.status(500).json({ isSuccess: false, error: error });
  }
};

const updateTask = async (req, res, next) => {
  const { id } = req.params;
  const {taskStatus} = req.body
  try {

    const userId = getUserIdWithToken(req.cookies.token);
    const taskDetail = await Tasks.findById(id);

    const task = await Tasks.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true }
    );


    const user = userId == taskDetail.userId ? await User.findById(taskDetail.leadId) : await User.findById(taskDetail.userId);
    

    if(taskStatus == "3"){

      let userPoint = await User.findById(taskDetail.userId)
      let newBalance = userPoint.point + taskDetail.point
      await User.findByIdAndUpdate(
        taskDetail.userId,
        { point: newBalance },
        { new: true }
      );

      const point = await Points.create({
        userId: taskDetail.userId,
        pointType: "1",
        point: taskDetail.point,
        pointDescription: "Earned points from task.",
        pointDate: new Date(),
      });

    }


    const mailTemplate = taskUpdateTemplate("Task Status Changed!", taskDetail.description);
    await sendMail(user.email, "Task Status Changed", mailTemplate);
    const taskNotification = await createNotification(user._id, "Task status has been updated.", `Task status has been updated. Please check your task list.` )  

    return res.status(200).json({
      isSuccess: true,
      message: "Tasks updated successfully.",
      task,
    });



  } catch (error) {
    return res.status(500).json({
      isSuccess: false,
      error: error,
    });
  }
};

const getAllTasks = async (req, res, next) => {
  try {
    const userType = getUserTypeWithToken(req.cookies.token);
    const userId = getUserIdWithToken(req.cookies.token);
    const leadId = getUserIdWithToken(req.cookies.token);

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

const getTaskDetail = async (req, res, next) => {
  const { id } = req.params;
  console.log(id)
  try {
    const task = await Tasks.findById(id);
    return res.status(200).json({ isSuccess: true, task });
  } catch (error) {
    return res.status(400).json({ isSuccess: false, error: error });
  }
};

module.exports = { createTask, getAllTasks, getTaskDetail, updateTask };
