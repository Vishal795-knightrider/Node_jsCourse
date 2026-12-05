const express=require("express")
const routes=require("./routes/user")
const mongoose=require("mongoose")
const logReqRes = require("./middleware")
const connectDb=require("./connection")

const app=express()
const PORT=3000;

async function startServer(){
  await connectDb()

  app.listen(PORT,()=>{
    console.log(`server running on port on:${PORT}`)
  })
}
startServer()

app.use(express.json())
app.use(logReqRes("log.txt"))      // log file
app.use("/users",routes)
