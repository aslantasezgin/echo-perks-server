const Points = require("../modules/Points.js")



const earnPoint = async(req,res,next) => {
    try{
     const point = Points.create(req.body)
     return res.status(201).json({isSuccess:true, message:"Points have been added successfully.", point})
    }catch(error){
     return res.status(400).json({isSuccess:false, message:"An error occurred while adding points."})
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

module.exports = {earnPoint, spentPoint}