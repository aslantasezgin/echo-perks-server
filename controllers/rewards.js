const Rewards = require("../modules/Rewards.js")


const createReward = async (req,res,next) => {
    const {slug} = req.body
    try{
        const slugControl = await Rewards.findOne({ slug: slug });

        if(slugControl != null){
            res.status(400).json({isSuccess:false, message:"The Rewards regarding this slug has been added before."})

        }else{
            const rewards = await Rewards.create(req.body) 

            res.status(201).json({isSuccess:true, message: "Rewards created successfully.", rewards})
        }

    }catch(error){
        res.status(500).json({isSuccess:false, message:"An error occurred while creating Rewards"})
    }
}


const updateReward = async(req,res,next)=>{
    const {id} = req.params
    try{
        const rewards = await Rewards.findByIdAndUpdate(id, {$set:req.body}, {new:true})
        res.status(200).json({isSuccess:true, message:"Rewards updated successfully.", rewards})
    }catch(error){
        res.status(500).json({isSuccess:false, message:"An error occurred while updating Rewards"})
    }
}


const deleteReward =async(req,res,next)=>{
    const {id} = req.params
    try{
        const rewards = await Rewards.findByIdAndDelete(id)
        res.status(200).json({isSuccess:true, message:"Rewards deleted successfully."})
    }catch(error){
        res.status(500).json({isSuccess:false, message:"An error occurred while deleting Rewards"})
    }
}

const getAllRewards = async(req,res,next)=>{
    try{
        const rewards = await Rewards.find()
        res.status(200).json({isSuccess:true, rewards})
    }catch(error){
        res.status(500).json({isSuccess:false, message: error });

    }
}

const getRewardsDetail = async(req,res,next)=>{
    try{
     const {id} = req.params
     const rewards = await Rewards.findOne({_id: id})
     res.status(200).json({isSuccess:true, rewards})
    }catch(error){
        res.status(500).json({isSuccess:false, message: error });
    }
}

module.exports = {createReward, updateReward, deleteReward, getAllRewards, getRewardsDetail}