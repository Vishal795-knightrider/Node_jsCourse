const User=require("../models/user")

async function getAllUsers(req,res){
  const allUsers=await User.find()
  return res.json(allUsers)
}

async function getUserById(req,res){
  const {id}=req.params
  const user=await User.findById(id)
  if(!user) return res.status(400).json({
    message:"user not found" 
  })
  return res.status(202).json(user)
}

async function updateUserById(req,res){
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
}

async function createNewUser(req,res){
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
}

async function deleteUserById(req,res){
  const {id}=req.params
  await User.findByIdAndDelete(id)
  return res.json({
    message:"successfully deleted"
  })
}

module.exports={getAllUsers,getUserById,updateUserById,createNewUser,deleteUserById}