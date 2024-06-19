const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const db = require("./config/db.js");
const cloudinary = require("cloudinary").v2


//routes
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
const positionRoutes = require("./routes/positions.js")
const countryRoutes = require("./routes/countries.js")
const cityRoutes = require("./routes/cities.js")
const pointRoutes = require("./routes/point.js")
const notificationRoutes = require("./routes/notifications.js")


//config
dotenv.config();
          
cloudinary.config({ 
  cloud_name: 'dfsnp5z9v', 
  api_key: '476151811731492',   
  api_secret: 'yx8w6mAG1u4Yx4ojNqFP6-ECyqU' 
});

const app = express();
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true 
}));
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
app.use("/", positionRoutes)
app.use("/", countryRoutes)
app.use("/", cityRoutes)
app.use("/", pointRoutes)
app.use("/", notificationRoutes)

db();
const PORT = 5000;

app.listen(PORT, () => {
  console.log("server is running on port:", PORT);
});
