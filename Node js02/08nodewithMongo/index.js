const express=require("express")
const mongoose=require("mongoose")
const fs=require("fs")


const app=express()
app.use(express.json())
const PORT=3000;

mongoose.connect('mongodb://127.0.0.1:27017/app')
.then(()=>console.log("mongoDB connected"))
.catch((err)=>console.log("Mongo Error",err))

const userSchema= new mongoose.Schema({
  firstName:{
    type:String,
    required:true
  },
  lastName:{
    type:String
  },
  email:{
    type:String,
    required:true,
    unique:true
  },
  jobTitle:{
    type:String,
  },
  gender:{
    type:String
  }
})

const User=mongoose.model('user',userSchema)

// middleware
app.use((req,res,next)=>{
  fs.appendFile("log.txt",`\n${Date.now()}:${req.ip} ${req.method}: ${req.path}`,(err,data)=>{
    next();
  })
})


//Routes
app.get('/users',async(req,res)=>{
  const users=await User.find()
  return res.status(200).json(
    users
  )
}) 

app.get('/users/:id',async(req,res)=>{
  const {id}=req.params
  const user=await User.findById(id)
  if(!user) return res.status(400).json({
    message:"user not found" 
  })
  return res.status(202).json(
    user
  )
})

app.post('/users', async(req,res)=>{
  const result=await User.create({
    firstName:req.body.first_name,
    lastName:req.body.last_name,
    email:req.body.email,
    gender:req.body.gender,
    jobTitle:req.body.job_title
  })
  
  return res.status(201).json({
    message:"successfully inserted",
    result
  })
})

app.patch("/users/:id",async(req,res)=>{
  const {id}=req.params
  const updateData = {};
  
  if(req.body.first_name !== undefined){
    updateData.firstName = req.body.first_name;
  }
  if(req.body.last_name !== undefined){
    updateData.lastName = req.body.last_name;
  }
  if(req.body.email !== undefined){
    updateData.email = req.body.email;
  }
  if(req.body.gender !== undefined){
    updateData.gender = req.body.gender;
  }
  if(req.body.job_title !== undefined){
    updateData.jobTitle = req.body.job_title;
  }
  
  const updatedUser = await User.findByIdAndUpdate(id,{$set: updateData},{new: true,runValidators: true});

  return res.json({
    message:"succesfuklly updated",
    updated_user:updatedUser
  })
  
})

app.delete("/users/:id",async(req,res)=>{
  const {id}=req.params
  await User.findByIdAndDelete(id)
  return res.json({
    message:"successfully deleted"
  })

})
app.listen(PORT,()=>{
  console.log(`server started on port:${PORT}`)
})