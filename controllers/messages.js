const Messages = require("../modules/Messages");
const User = require("../modules/User");
const { getUserIdWithToken } = require("../utils/getUserIdWithToken");
const Tasks = require("../modules/Tasks.js");
const { createNotification } = require("./notifications");

const createMessage = async (req, res, next) => {
  try {
    const senderId = getUserIdWithToken(req.cookies.token);
    const sender = await User.findById(senderId);
    const task = await Tasks.find({_id:req.body.taskId})
    const userPosition = sender.positionName;
    const userFullname = sender.fullname;
    const messageData = {
      ...req.body,
      senderId: senderId,
      senderFullname: userFullname,
      senderPosition: userPosition,
    };
    const messages = await Messages.create(messageData);
    const messageNotification = await createNotification(req.body.receiverId, "You Have A New Message", `A message has been sent to you in the ${task[0].title} task, please check it.` )  


    return res
      .status(200)
      .json({
        isSuccess: true,
        message: "Your message has been sent successfully.",
        messages,
      });
  } catch (error) {
    return res.status(400).json({ isSuccess: false, error: error });
  }
};


const getMessages = async(req,res,next) => {
  const {id} = req.params
  try{
  const messages = await Messages.find({taskId:id})
  return res.status(200).json({isSuccess:true, messages})
} catch (error) {
  return res.status(400).json({ isSuccess: false, error: error });
}
}

module.exports = { createMessage, getMessages };
