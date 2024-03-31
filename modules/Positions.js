const mongoose = require("mongoose")

const positionsSchema = new mongoose.Schema({
positionName:{
    type:String,
    required:true
}
})


module.exports = mongoose.model("Positions", positionsSchema)