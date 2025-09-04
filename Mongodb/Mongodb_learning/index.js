const express = require("express");
const app = express();
const mongoose = require('mongoose');
const port = 3002;
app.use(express.json());
app.use(express.urlencoded({extended:true}))
// create product shema
const productSchema = new mongoose.Schema({
    title:String,
  
    price:Number,
    description:String,
    createdAt:{
        type:Date,
        default:Date.now
    }

})
const Product =  mongoose.model("Products",productSchema)

const connectDB = async()=>{
    try{
      await mongoose.connect('mongodb://localhost:27017/testDemo') 
      console.log("db is  connected"); 
    }


catch(error){
    console.log("db is not connected");
    console.log(error.message);
    process.exit(1);
}
}
app.get("/",(req,res)=>{
    res.send("welcome to home page")
})
app.post("/products",async(req,res)=>{
    try{
        //get data from request body
        const title = req.body.title;
        const price = req.body.price;
        const description = req.body.description;

        const newProduct = new Product({
         title: title,
         price:price,
         description :description,  
        })
        const productData= await newProduct.save();
        res.status(201).send( productData);
    }catch(error){
        res.status(500).send({message:error.message})
    }
  


})
app.listen(port,async()=>{
    console.log(`server is running at http://localhost:${port}`)
      await connectDB();
});
