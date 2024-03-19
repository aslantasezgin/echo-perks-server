const Posts = require("../modules/Posts");


const getAllPosts = async(req,res,next) => {
    try{
        const posts = await Posts.find()
        return res.status(200).json({isSuccess:true, posts})
    }catch(error){
        return res.status(500).json({isSuccess:false, error:error})
    }
}


module.exports = {getAllPosts}