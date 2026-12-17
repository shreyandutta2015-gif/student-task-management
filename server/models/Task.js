const mongoose=require("mongoose");
const taskSchema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,index:true},title:{type:String,required:true,trim:true,maxlength:90},description:{type:String,trim:true,maxlength:300,default:""},dueDate:{type:String,required:true},priority:{type:String,enum:["Low","Medium","High"],default:"Medium"},status:{type:String,enum:["pending","progress","done"],default:"pending"}},{timestamps:true});
module.exports=mongoose.model("Task",taskSchema);
