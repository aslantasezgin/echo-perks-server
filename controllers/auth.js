const User = require("../modules/User.js");
const Post = require("../modules/Posts.js")
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { registerTemplate, sendMail } = require("../utils/mail.js");

const register = async (req, res, next) => {
  const { username, password, email, img } = req.body;
  try {
    const user = await User.findOne({ email });
    if (user != null) {
      return res
        .status(400)
        .json({
          isSuccess: false,
          message: "There is a user belonging to this email.",
        });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({
          isSuccess: false,
          message: "Your password must be greater than 6 characters.",
        });
    }
    const passwordHash = await bcrypt.hash(password, 12);

    const newUser = await User.create({ ...req.body, password: passwordHash });

   
    const mailTemplate = registerTemplate(username, password)
    await sendMail(email, "Welcome To The Reward App ", mailTemplate);

    const token = await jwt.sign(
      { id: newUser._id, userType: newUser.userType },
      "SECRET_KEY",
      { expiresIn: "1h" }
    );

    res.status(200).json({
      newUser,
    });

    const post = await Post.create({
      img:img,
      title: "A New Member Joined Us!",
      content: `New user "${username}" has been created.`,
      user: newUser._id
    });

    res.status(200).json({isSuccess:true})

  } catch (error) {
    res.status(500).json({ isSuccess: false, message: error });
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
    res.status(500).json({ isSuccess: false, message: error });
  }
};

module.exports = { register, login };
