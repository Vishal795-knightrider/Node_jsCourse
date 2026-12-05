const mongoose=require("mongoose")


async function connectDb(){
  await mongoose.connect('mongodb://127.0.0.1:27017/app')
  .then(()=>console.log("mongoDB connected"))
  .catch((err)=>console.log("Mongo Error",err))
}

module.exports=connectDb