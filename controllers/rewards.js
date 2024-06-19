const Rewards = require("../modules/Rewards.js");
const Users = require("../modules/User.js");
const Points = require("../modules/Points.js");
const Orders = require("../modules/Orders.js");
const Cities = require("../modules/Cities.js")
const Countries = require("../modules/Countries.js")

const cloudinary = require("cloudinary").v2;

const { orderTemplate, sendMail, orderCreatedTemplate } = require("../utils/mail.js");
const { getUserIdWithToken } = require("../utils/getUserIdWithToken.js");

const createReward = async (req, res, next) => {
  const { slug, img} = req.body;
  try {
    const slugControl = await Rewards.findOne({ slug: slug });

    if (slugControl != null) {
      res.status(400).json({
        isSuccess: false,
        message: "The Rewards regarding this slug has been added before.",
      });
    } else {

 
        const isCreateImg = await cloudinary.uploader.upload(img, {
          folder: "rewards",
        });

        req.body.img = isCreateImg.url


      const rewards = await Rewards.create(req.body);

      res.status(201).json({
        isSuccess: true,
        message: "Rewards created successfully.",
        rewards,
      });
    }
  } catch (error) {
    res.status(500).json({
      isSuccess: false,
      message: "An error occurred while creating Rewards",
    });
  }
};

const updateReward = async (req, res, next) => {
  const { id} = req.params;
  const {img} = req.body
  try {


    if(img){
      const isUpdateImg = await cloudinary.uploader.upload(img, {
        folder: "rewards",
      });
  
      req.body.img = isUpdateImg.url
    }


    const rewards = await Rewards.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true }
    );
    res.status(200).json({
      isSuccess: true,
      message: "Rewards updated successfully.",
      rewards,
    });
  } catch (error) {
    res.status(500).json({
      isSuccess: false,
      message: "An error occurred while updating Rewards",
    });
  }
};

const deleteReward = async (req, res, next) => {
  const { id } = req.params;
  try {
    const rewards = await Rewards.findByIdAndDelete(id);
    res
      .status(200)
      .json({ isSuccess: true, message: "Rewards deleted successfully." });
  } catch (error) {
    res.status(500).json({
      isSuccess: false,
      message: "An error occurred while deleting Rewards",
    });
  }
};

const getAllRewards = async (req, res, next) => {
  try {
    const rewards = await Rewards.find();
    res.status(200).json({ isSuccess: true, rewards });
  } catch (error) {
    res.status(500).json({ isSuccess: false, message: error });
  }
};

const getRewardsDetail = async (req, res, next) => {
  try {
    const { id } = req.params;
    const rewards = await Rewards.findOne({ _id: id });
    res.status(200).json({ isSuccess: true, rewards });
  } catch (error) {
    res.status(500).json({ isSuccess: false, message: error });
  }
};


const getRewardsDetailBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const rewards = await Rewards.findOne({ slug: slug });
    res.status(200).json({ isSuccess: true, rewards });
  } catch (error) {
    res.status(500).json({ isSuccess: false, message: error });
  }
};

const earnReward = async (req, res, next) => {
  const { id } = req.params;
  const {pointType } = req.body;
  try {
    const reward = await Rewards.findById(id);
    const userId = getUserIdWithToken(req.cookies.token);
    const user = await Users.findById(userId);

    if (reward.price > user.point) {
      return res
        .status(200)
        .json({
          isSuccess: false,
          message: "Your points balance is not enough.",
        });
    }
    let rewardQuantity = reward.quantity;
    if (rewardQuantity == 0) {
      return res
        .status(200)
        .json({
          isSuccess: false,
          message: "The gift you want to buy is sold out.",
        });
    }
    rewardQuantity--;
    await Rewards.findByIdAndUpdate(
      id,
      { quantity: rewardQuantity },
      { new: true }
    );

    let userNewBalance = user.point - reward.price;
    await Users.findByIdAndUpdate(
      userId,
      { point: userNewBalance },
      { new: true }
    );

    const point = await Points.create({
        userId: userId,
        pointType: pointType,
        point: reward.price,
        pointDescription: "Spent points from reward purchase",
        pointDate: new Date(),
      });

      const city = await Cities.findById(user.cityId)
      const country = await Countries.findOne({id : user.countryId})
        const userInfo = {
         userId: userId,
         fullname: user.fullname,
         country:country.name,
         city:city.name,
         email:user.email,
         address: user.address
        }

        const order = await Orders.create({
            user: userInfo,
            orderDate: new Date(),
            orderPrice: reward.price,
            orderProduct: reward,
            orderStatus: 0
          });

          const mailTemplate = orderCreatedTemplate("Your order has been created", "Your order has been created. You will be notified by e-mail when your order is confirmed.");
          await sendMail(userInfo.email, "Your orders created", mailTemplate);

       return res.status(200).json({isSuccess:true, message:"Your order has been created.", order})

  } catch (error) {
    return res.status(400).json({ isSuccess: false, error: error });
  }
};

module.exports = {
  createReward,
  updateReward,
  deleteReward,
  getAllRewards,
  getRewardsDetail,
  earnReward,
  getRewardsDetailBySlug
};
