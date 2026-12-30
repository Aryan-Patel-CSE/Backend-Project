// require('dotenv').config({path:'./env'})
import dotenv from "dotenv"
import connectDB from "./db/index.js";

dotenv.config({
    path:"./env"
})
connectDB();





//not mostly used as it pollute index much 

// import express from "express";
// const app = express();

// (async () =>{
//     try{
//         await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
//         app.on("error",(error)=>{
//             console.log("ERROR",error)
//         })
//     }catch(error){
//         console.log("ERROR: ",error)
//     }
// })()
