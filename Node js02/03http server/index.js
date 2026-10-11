const http=require('http')

const myServer=http.createServer((req,res)=>{
  console.log("new request receive")
  res.end("hello from server")
})

myServer.listen(3000,()=>{
  console.log("server okkk")
})