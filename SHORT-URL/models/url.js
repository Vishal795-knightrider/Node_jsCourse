const mongoose=require("mongoose")

const urlSchema=new mongoose.Schema({
  shortId:{
    type:String,
    required:true,
    unique:true
  },
  redirectUrl:{
    type:String,
    required:true
  },
  visitHistory:[{ timestamp:{type:Number}}],    //array of objects
  createdBy:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"users"
  }
},{timestamps:true})   //koi bhi entry kitne baje hui

const Url=mongoose.model('url',urlSchema)
module.exports=Url