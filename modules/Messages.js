const mongoose = require("mongoose")


const messagesSchema = new mongoose.Schema({
taskId:{
    type:mongoose.Schema.ObjectId,
    required:true
},
senderId:{
    type:mongoose.Schema.ObjectId,
    required:true
},
senderFullname:{
    type:String,
    required:true,
},
senderPosition:{
    type:String,
    required:true
},
message:{
    type:String,
    required:true
},
receiverId:{
    type:mongoose.Schema.ObjectId,
    required:true
},

})

module.exports = mongoose.model("Messages", messagesSchema)