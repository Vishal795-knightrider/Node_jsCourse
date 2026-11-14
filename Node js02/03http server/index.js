const http=require('http')    //built in module
const fs=require('fs')

const myServer=http.createServer((req,res)=>{
  const log=`${Date.now()}: ${req.url} New req receive\n`
  fs.appendFile('log.txt',log,(err,data)=>{
    res.end("Hello from server")
  })
  switch(req.url){ 
    case '/': res.end("Homepage")
    break
    case '/about': res.end("i am vishal")
    break
    default : res.end("404 Not Found")
  }
  // console.log(req)
  // console.log("new request receive")
  // res.end("hello from server")
})

myServer.listen(3000,()=>{
  console.log("server okkk")
}) 