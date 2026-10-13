const http=require('http')    //built in module

const myServer=http.createServer((req,res)=>{
  console.log(req)
  console.log("new request receive")
  res.end("hello from server")
})

myServer.listen(3000,()=>{
  console.log("server okkk")
})