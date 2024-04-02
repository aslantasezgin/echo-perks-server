const mongoose = require("mongoose")


const teamsSchema = new mongoose.Schema({
teamName:{
    type:String,
    required:true
},
teamLeadId:{
    type:mongoose.Schema.ObjectId,
},
teamLeadFullName:{
    type:String,
}
})


module.exports = mongoose.model("Teams", teamsSchema)