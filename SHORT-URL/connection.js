const mongoose=require("mongoose")

async function connectDB(url){
  await mongoose.connect(url)
  .then(()=>console.log("DB connected"))
  .catch((err)=>console.log("DB connection error",err))
}

module.exports=connectDB