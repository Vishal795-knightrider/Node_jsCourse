const express=require("express")
const users=require("./MOCK_DATA.json")
const fs=require("fs")
const mongoose=require("mongoose")


const app=express()
app.use(express.json())
const PORT=3000;


// middleware
app.use((req,res,next)=>{
  fs.appendFile("log.txt",`\n${Date.now()}:${req.ip} ${req.method}: ${req.path}`,(err,data)=>{
    next();
  })
})


//Routes
app.get('/users',(req,res)=>{
  res.setHeader('X-myName',"Vishal")   //custom header in res object
  return res.json(users);
}) 

app.get('/users/:id',(req,res)=>{
  const id=Number(req.params.id)
  const user=users.find(user=>user.id===id)
  if(!user) return res.status(400).json({
    message:"user not found"
  })
  return res.send(user)
})

app.post('/users',(req,res)=>{
  const newUser={
    id:users.length+1,
    first_name:req.body.first_name,
    last_name:req.body.last_name,
    email:req.body.email,
    gender:req.body.gender,
    job_title:req.body.job_title
  } 
  
  return res.status(201).json({
    message:"successfully inserted",
    newUser
  })
})

app.patch("/users/:id",(req,res)=>{
  const id=Number(req.params.id)
  const user=users.find(user=>user.id===id)

  if(req.body.first_name!==undefined) user.first_name=req.body.first_name
  if(req.body.last_name!==undefined) user.last_name=req.body.last_name
  if(req.body.email!==undefined) user.email=req.body.email
  if(req.body.gender!==undefined) user.gender=req.body.gender
  if(req.body.job_title!==undefined) user.job_title=req.body.job_title

  return res.json({
    message:"succesfuklly updated",
    updated_user:user
  })
  
})

app.delete("/users/:id",(req,res)=>{
  const id=Number(req.params.id)
  const idx=users.findIndex(user=>user.id===id)

  users.splice(idx,1)
  return res.json({
    message:"successfully deleted"
  })

})
app.listen(PORT,()=>{
  console.log(`server started on port:${PORT}`)
})