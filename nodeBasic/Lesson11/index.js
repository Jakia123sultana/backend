
const express = require("express");
const app = express();
const PORT = 3000 ;
const myMiddleWare=(req,res,next)=>{
    console.log("Middleware function");
    req.currentTime = new Date(Date.now());
    next();
}
app.get("/",(req,res)=>{
    console.log("i am home" + req.currentTime)
    res.send("Hello i am home route");
})
app.use(myMiddleWare);

app.listen(PORT,()=>{
    console.log(`server is running at http://localhost:${PORT}`)
})