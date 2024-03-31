
const mongoose = require("mongoose")

const citiesSchema = new mongoose.Schema({
country_id:{
    type:String,
},
name:{
    type:String
}
})


module.exports = mongoose.model("Cities", citiesSchema)