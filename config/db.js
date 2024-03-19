const mongoose = require("mongoose");

const MONGO_URL =
  "mongodb+srv://aslantasezginn:Aslanta261021.@echoperks.tuez4ru.mongodb.net/?retryWrites=true&w=majority&appName=echoPerks";

const db = () => {
  mongoose
    .connect(MONGO_URL)
    .then(() => {
      console.log("MongoDB bağlantısı başarılı");
    })
    .catch((err) => {
      console.error("MongoDB bağlantı hatası:", err);
    });
};

module.exports = db;
