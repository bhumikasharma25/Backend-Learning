const http = require("node:http");
const server = http.createServer((req,res)=>{
    console.log("Recieved Request: ",req.method,req.url);
    res.setHeader("content-type" , "text/plain");
    if(req.url === "/"){
        res.statusCode = 200;
        res.end("Welcome to my backend server!")
    }
    else if(req.url === "/about"){
        res.statusCode = 200;
        res.end("I am learning backend development")
    }
    else if(req.url === "/health"){
        res.statusCode = 200;
        res.end("Server is healthy");
    }
    else{
        res.statusCode = 404;
        res.end("Page not found");
    }
});

server.listen(4000,()=>{
    console.log("Server is running on http://localhost:4000");
});
