const express=require("express")
const users=require("./MOCK_DATA.json")


const app=express()
app.use(express.json())
const PORT=3000;

app.get('/users',(req,res)=>{
  return res.json(users);
}) 

app.get('/users/:id',(req,res)=>{
  const id=Number(req.params.id)
  const user=users.find(user=>user.id===id)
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

  users.push(newUser)
})

app.listen(PORT,()=>{
  console.log(`server started on port:${PORT}`)
})