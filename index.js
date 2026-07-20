
const http=require('http')

const server=http.createServer((req,res)=>{
   res.end('Hello world page 5000')
})

server.listen(5000)