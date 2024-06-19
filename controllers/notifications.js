const Notifications = require("../modules/Notifications.js");
const { getUserIdWithToken } = require("../utils/getUserIdWithToken.js");

const createNotification = async (userId, title, description) => {

    const notification = await Notifications.create({
      userId: userId,
      title: title,
      description: description,
    });

};



const getAllNotifications = async(req,res,next) => {
    const id = getUserIdWithToken(req.cookies.token)
    try{
     const notifications = await Notifications.find({userId:id})
     return res.status(200).json({isSuccess:true, notifications})
    }catch(error){
     return res.status(500).json({isSuccess:false, error: error})
    }
}



module.exports = { createNotification, getAllNotifications };
