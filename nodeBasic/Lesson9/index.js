const express = require("express");
const app = express();
const PORT = 3001;
var bodyParser = require('body-parser')

// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: false }))

// parse application/json
app.use(bodyParser.json())
//with Query
// app.get("/", (req, res) => {
//     const id = req.query.id;
//     const name = req.query.name;
//     res.send(`Student id : ${id} name is :${name}`)

//   })
//header
// app.get("/", (req, res) => {
//     const id = req.header('id');
//     const name = req.header('name');
//     res.send(`Student id : ${id} name is :${name}`)

//   })
  //params
//   app.get("/userID/:id/userName/:name", (req, res) => {
//     const id = req.params.id;
//     const name = req.params.name;
//     res.send(`Student id : ${id} name is :${name}`)

//   })
  //body parser
//   app.post("/user", (req, res) => {
//     const name = req.body.name;
//     const age = req.body.age;
//     res.send(`Welcome ${name}. Your age is ${age}`);
// });

//From create 

app.get("/register",(req,res)=>{
  res.sendFile(__dirname+"/index.html");
});
app.post("/register",(req,res)=>{
  const fullName = req.body.fullName;
  const age = req.body.age;
  res.send(`<h2>Your name is ${fullName} and age is ${age}</h2>`);
})
  
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });