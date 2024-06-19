const Points = require("../modules/Points.js")
const User = require("../modules/User.js")
const { createNotification } = require("./notifications.js")



const earnPoint = async(req,res,next) => {
    try{
     const point = Points.create(req.body)
     return res.status(201).json({isSuccess:true, message:"Points have been earned successfully.", point})
    }catch(error){
     return res.status(400).json({isSuccess:false, message:"An error occurred while adding points."})
    }
}

const addPoint = async(req,res,next) => {
    const {id} = req.params
    const {point} = req.body
    try{
    const user = await User.findOne({_id:id})
    user.point = user.point + parseFloat(point)
    await user.save()

    const pointResult = await Points.create({
        userId: id,
        pointType: 1,
        point: parseFloat(point),
        pointDescription: "Earned points from manuel points",
        pointDate: new Date(),
      })

    const pointNotification = await createNotification(id, "Earned Points", `Congratulations. You earned ${parseFloat(point)} points` )  

    return res.status(200).json({isSuccess:true, message:"Points have been added successfully."})
    }catch(error){
        return res.status(400).json({isSuccess:false, message:"An error occurred while adding points."})

    }
}


const getUserPointHistory = async(req,res,next) => {
    const {id} = req.params
    try{
     const userPointHistory = await Points.find({userId:id})
     console.log(userPointHistory)
     return res.status(200).json({isSuccess:true, userPointHistory })
    }catch(error){
        return res.status(400).json({isSuccess:false, message:"An error occurred while get point history."})
    }
}

const spentPoint = async(req,res,next) => {
    try{
     const point = Points.create(req.body)
     return res.status(201).json({isSuccess:true, message:"Point spending was successful..", point})
    }catch(error){
     return res.status(400).json({isSuccess:false, message:"An error occurred while spending points."})
    }
}


module.exports = {earnPoint, spentPoint, addPoint, getUserPointHistory}