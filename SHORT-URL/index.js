const express=require("express")
const routes=require("./routes/url")
const connectDB = require("./connection")

const app=express()
app.use(express.json())
const PORT=3000

connectDB('mongodb://127.0.0.1:27017/shortUrl')

app.use("/url",routes)

app.listen(PORT,()=>{
  console.log(`server is runnning on PORT:${PORT}`)
})