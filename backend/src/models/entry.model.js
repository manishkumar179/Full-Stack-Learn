const mongoose = require("mongoose")

const entrySchema = new mongoose.Schema({

   user:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"User"
   },

   topicName:{
      type:String,
      required:true
   },

   description:{
      type:String,
      required:true
   },

   studyDuration:{
      type:Number,
      required:true
   },

   difficultyLevel:{
      type:String,
      enum:["Easy","Medium","Hard"]
   }

},{timestamps:true})

const EntryModel = mongoose.model(
   "Entry",
   entrySchema
);

module.exports = EntryModel