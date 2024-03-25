const mongoose = require("mongoose")


const teamsSchema = new mongoose.Schema({
teamName:{
    type:String,
    required:true
},
teamLeadId:{
    type:mongoose.Schema.ObjectId,
    required:true
},
teamLeadFullName:{
    type:String,
    required:true
}
})


module.exports = mongoose.model("Teams", teamsSchema)