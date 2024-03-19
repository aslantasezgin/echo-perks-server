const Announcement = require("../modules/Announcements")


const createAnnouncement = async (req,res,next) => {

    const {slug} = req.body
    try{

        const slugControl = await Announcement.findOne({ slug: slug });
        if(slugControl != null){
            res.status(400).json({isSuccess:false, message:"The announcement regarding this slug has been added before."})

        }else{
            const announcement = await Announcement.create(req.body) 
            res.status(201).json({isSuccess:true, message: "Announcement created successfully.", announcement})
        }

    }catch(error){
        res.status(500).json({isSuccess:false, message:"An error occurred while creating announcements"})
    }
}


const updateAnnouncement = async(req,res,next)=>{
    const {id} = req.params
    try{
        const announcement = await Announcement.findByIdAndUpdate(id, {$set:req.body}, {new:true})
        res.status(200).json({isSuccess:true, message:"Announcement updated successfully.", announcement})
    }catch(error){
        res.status(500).json({isSuccess:false, message:"An error occurred while updating announcements"})
    }
}


const deleteAnnouncement =async(req,res,next)=>{
    const {id} = req.params
    try{
        const announcement = await Announcement.findByIdAndDelete(id)
        res.status(200).json({isSuccess:true, message:"Announcement deleted successfully."})
    }catch(error){
        res.status(500).json({isSuccess:false, message:"An error occurred while deleting announcements"})
    }
}

const getAllAnnouncements = async(req,res,next)=>{
    try{
        const announcements = await Announcement.find()
        res.status(200).json({isSuccess:true, announcements})
    }catch(error){
        res.status(500).json({isSuccess:false, message: error });

    }
}

const getAnnouncementDetail = async(req,res,next)=>{
    try{
     const {id} = req.params
     const announcement = await Announcement.findOne({_id: id})
     res.status(200).json({isSuccess:true, announcement})
    }catch(error){
        res.status(500).json({isSuccess:false, message: error });
    }
}

module.exports = {createAnnouncement, updateAnnouncement, deleteAnnouncement, getAllAnnouncements, getAnnouncementDetail}