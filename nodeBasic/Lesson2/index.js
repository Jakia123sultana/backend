const fs = require("fs");
// console.log(fs);
// fs.writeFile("demo.text","my name is jakia" ,(error)=>{
//     if(error){
//         console.log(err);
//     }
//     else{
//         console.log("Successful");
//     }
// })
// How to update file
// fs.appendFile("demo.text", ". I am 30 years old", (err)=>{
//     if(err){
//         console.log(err);
//     }else{
//         console.log("Updated Successful")
//     }
// })
// How to read file
// fs.readFile("demo.text", 'utf-8', (err, data)=>{
//     if(err){
//         console.log(err);
//     }else{
//         console.log(data)
//     }
// })
// How to rename file
// fs.rename("demo.text", 'demo2.txt', (err)=>{
//     if(err){
//         console.log(err);
//     }else{
//         console.log("successfully renamed")
//     }
// })
// How to delete file
// fs.unlink('demo2.txt', (result)=>{
//     if(result){
//         console.log("successfully deleted");
//     }else{
//         console.log("successfully not deleted")
//     }
// })
// How to check the existance
fs.exists('demo2.txt', (result)=>{
    if(result){
        console.log("found");
    }else{
        console.log("not found")
    }
})
