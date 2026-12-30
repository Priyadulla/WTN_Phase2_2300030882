const http=require('http');
http.createServer((req,res)=>{
  res.writeHead(200,{'Content-Type':'application/json'});
  res.end(JSON.stringify([{id:1,name:'Asha',department:'CSE'}]));
}).listen(3000,()=>console.log('http://localhost:3000'));
