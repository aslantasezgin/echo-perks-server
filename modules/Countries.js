
const mongoose = require("mongoose")

const countriesSchema = new mongoose.Schema({
sortname:{
    type:String,
},
name:{
    type:String
}
})


module.exports = mongoose.model("Countries", countriesSchema)