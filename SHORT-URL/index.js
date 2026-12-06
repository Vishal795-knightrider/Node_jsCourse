const express=require("express")
const routes=require("./routes/url")
const connectDB = require("./connection")
const Url=require("./models/url")
const path=require("path")
const staticRoute=require('./routes/staticRouter')

const app=express()
app.use(express.json())
app.use(express.urlencoded({extended:false}))    //to support form data
const PORT=3000

app.set('view engine',"ejs")             //our view engine is ejs
app.set("views",path.resolve("./views"))   //ejs ki files is folder me hai

connectDB('mongodb://127.0.0.1:27017/shortUrl')

app.use("/url",routes)
app.use("/",staticRoute)

app.listen(PORT,()=>{
  console.log(`server is runnning on PORT:${PORT}`)
})