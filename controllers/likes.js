const Likes = require("../modules/Likes.js");
const Posts = require("../modules/Posts.js");

const addLike = async (req, res, next) => {
  const { postId } = req.body;
  try {
    const like = await Likes.create(req.body);
    const post = await Posts.findById(postId);
    let currentLikes = post.likes;
    currentLikes++;
    await Posts.findByIdAndUpdate(
      postId,
      { likes: currentLikes },
      { new: true }
    );
    return res.status(200).json({ isSuccess: true });
  } catch (error) {
    return res.status(500).json({ isSuccess: false, error: error });
  }
};

const disLike = async (req, res, next) => {
  const { id } = req.params;
  try {
    const like = await Likes.findOne({_id:id});
    console.log(like)

    const postId = like.postId
    const deleteLike = await Likes.findByIdAndDelete(id)
    const post = await Posts.findById(postId);
    let currentLikes = post.likes;
    currentLikes--;
    await Posts.findByIdAndUpdate(
      postId,
      { likes: currentLikes },
      { new: true }
    );
    return res.status(200).json({ isSuccess: true });
  } catch (error) {
    return res.status(500).json({ isSuccess: false, error: error });
  }
};

const getAllLikes = async (req, res, next) => {
  try {
    const likes = await Likes.find()
    res.status(200).json({isSuccess:true, likes})
  } catch(error) {
    res.status(400).json({isSuccess:false, error:error})
  }
};

module.exports = { addLike, disLike, getAllLikes };
