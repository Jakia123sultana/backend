const express = require("express");
const app = express();
const userRouter = require("./routes/users.route")
app.use("/api/user",userRouter)

app.get("/register", (req, res) => {
    res.statusCode = 202;
    res.sendFile(__dirname + "/views/register.html");
  });
  
app.get("/", (req, res) => {
    res.statusCode = 200;
    res.sendFile(__dirname + "/views/index.html");
  });
app.get("/login", (req, res) => {
    res.cookie("name", "rabeya");
    res.cookie("age", "30");
    res.send("Cookies set successfully!");
    res.end() // Ensure response is sent
});


app.get("/",(req,res)=>{
    res.send("<h1>I am a get request at home route</h1>")
})



app.use((req,res)=>{
    res.status(404).send("<h1>404 !!! Not a valid page</h1>")
})

// app.post("/",(req,res)=>{
//     res.send("I am a get request at post route")
// })

// app.put("/",(req,res)=>{
//     res.send("I am a get request at push route")
// })
module.exports = app;