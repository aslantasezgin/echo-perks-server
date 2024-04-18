const mongoose = require("mongoose")

const tasksSchema = mongoose.Schema({
 
 title:{
    type:String,
    required:true
 },
 leadId:{
    type:mongoose.Schema.ObjectId,
    required:true,
 },
 userId:{
    type:mongoose.Schema.ObjectId,
    required:true
 },
 userFullname:{
   type:String,
   required:true
 },
 description:{
    type:String,
    required:true
 },
 startDate:{
    type:Date,
    required:true
 },
 endDate:{
    type:Date,
    required:true
 },
 point:{
    type:Number,
    required:true
 },
 taskStatus:{
    type:Number,
    required:false,
    default:0
 }

})

module.exports = mongoose.model("Tasks", tasksSchema)