const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const db = require("./config/db.js");
const userRoutes = require("./routes/user.js");
const authRoutes = require("./routes/auth.js");
const announcementRoutes = require("./routes/announcements.js")
const rewardRoutes = require("./routes/rewards.js")
const postRoutes = require("./routes/posts.js")
const likeRoutes = require("./routes/likes.js")
const orderRoutes = require("./routes/orders.js")
const taskRoutes = require("./routes/tasks.js")
const messageRoutes = require("./routes/messages.js")
const teamsRoutes = require("./routes/teams.js")
dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: "30mb", extended: true }));
app.use(bodyParser.urlencoded({ limit: "30mb", extended: true }));
app.use(cookieParser());
app.use("/", userRoutes);
app.use("/", authRoutes);
app.use("/", announcementRoutes)
app.use("/", rewardRoutes)
app.use("/", postRoutes)
app.use("/", likeRoutes)
app.use("/", orderRoutes)
app.use("/", taskRoutes)
app.use("/", messageRoutes)
app.use("/", teamsRoutes)
db();
const PORT = 5000;

app.listen(PORT, () => {
  console.log("server is running on port:", PORT);
});
