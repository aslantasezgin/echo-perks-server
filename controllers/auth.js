const User = require("../modules/User.js");
const Post = require("../modules/Posts.js")
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { registerTemplate, sendMail } = require("../utils/mail.js");
const Teams = require("../modules/Teams.js");
const Positions = require("../modules/Positions.js");

const cloudinary = require("cloudinary").v2

const register = async (req, res, next) => {
  const { username, password, email, img, phoneNumber, teamId, positionId } = req.body;
  try {
    const user = await User.findOne({ email });
    const usernameControl = await User.findOne({ username})
    const phone = await User.findOne({ phoneNumber})
    const team = await Teams.findOne({ _id: teamId })
    const position = await Positions.findOne({_id: positionId})
    console.log(team)
    console.log(position)
    if (user != null) {
      return res
        .status(200)
        .json({
          isSuccess: false,
          message: "There is a user belonging to this email.",
        });
    }

    if(usernameControl !== null){
      return res
      .status(200)
      .json({
        isSuccess: false,
        message: "There is a user belonging to this username.",
      });
    }

    if(phone !== null){
      return res
      .status(200)
      .json({
        isSuccess: false,
        message: "There is a user belonging to this phoneNumber.",
      });
    }

    if (password.length < 6) {
      return res
        .status(200)
        .json({
          isSuccess: false,
          message: "This password must be greater than 6 characters.",
        });
    }
    const passwordHash = await bcrypt.hash(password, 12);

    const isCreateImg = await cloudinary.uploader.upload(img, {
      folder:"users"
    })

    req.body.img = isCreateImg.url

    const newUser = await User.create({ ...req.body, password: passwordHash, positionName:position.positionName, teamName: team.teamName });
    res.status(200).json({
      isSuccess:true,
      newUser,
      message:"The user has been created successfully."
    });
   
    const mailTemplate = registerTemplate(username, password)
    await sendMail(email, "Welcome To The Reward App ", mailTemplate);

    const post = await Post.create({
      img:isCreateImg.url,
      title: "A New Member Joined Us!",
      content: `New user "${username}" has been created.`,
      user: newUser._id
    });


  } catch (error) {
    res.status(500).json({ isSuccess: false, message: "An error has occurred. Please try again later." });
    console.log(error)
  }
};

const login = async (req, res, next) => {
  const { password, email } = req.body;
  try {
    const user = await User.findOne({ email: email });
    console.log(user);
    if (!user) {
      return res
        .status(400)
        .json({ isSuccess: false, message: "There is no such user." });
    }

    const passwordCompare = await bcrypt.compare(password, user.password);

    if (!passwordCompare) {
      return res
        .status(400)
        .json({ isSuccess: false, message: "Passwords do not match." });
    }

    const token = await jwt.sign(
      { id: user._id, userType: user.userType },
      "SECRET_KEY",
      { expiresIn: "1h" }
    );

    res.cookie("token", token, { httpOnly: true }).status(200).json({
      isSuccess: true,
      token,
    });
  } catch (error) {
    res.status(500).json({ isSuccess: false, message: "An error has occurred. Please try again later." });
  }
};

module.exports = { register, login };
