const fs=require('fs');
const http=require('http');

const server=http.createServer((req,res)=>{
    if(req.url==='/data' && req.method==='GET'){
        fs.readFile('data.json','utf-8',(err,data)=>{
            if(err){
                res.writeHead(500,{'Content-Type':'application/json'}); 
                res.end(JSON.stringify({error:'Failed to read data'}));
            }else{
                res.writeHead(200,{'Content-Type':'application/json'}); 
                res.end(data);
            }
        });
    }
    else if(req.url==='/data' && req.method==='POST'){
        let body='';
        req.on('data',(chunk)=>{
            body+=chunk.toString();
        });
        req.on('end',()=>{
            fs.readFile('data.json','utf-8',(err,data)=>{
                if(err){
                    res.writeHead(500,{'Content-Type':'application/json'});
                    res.end(JSON.stringify({error:'Failed to read data'}));
                }else{
                    const existingData=JSON.parse(data);
                    const newData=JSON.parse(body);
                    const updatedData=[...existingData,newData];
                    fs.writeFile('data.json',JSON.stringify(updatedData,null,2),(err)=>{
                        if(err){
                            res.writeHead(500,{'Content-Type':'application/json'}); 
                            res.end(JSON.stringify({error:'Failed to write data'}));
                        }else{
                            res.writeHead(200,{'Content-Type':'application/json'}); 
                            res.end(JSON.stringify({message:'Data added successfully',data:updatedData}));
                        }
                    });
                }
            });
        });
    }
    else{
        res.writeHead(404,{'Content-Type':'application/json'}); 
        res.end(JSON.stringify({error:'Endpoint not found'}));
    }
});

server.listen(3000,()=>{
    console.log('Server is listening on port 3000');
});     
