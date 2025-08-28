import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import connectDb from "./config/dbCon.js";
import userRoute from "./routes/user.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
let corsPotions = {
    origin: process.env.Frontend_URL,
    methods: ["GET","POST","PUT","DELETE","PATCH"],
    credentials: true,
}
connectDb();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors());

app.get("/",(req,res)=>{
    res.send("Hello World");
})
app.use("/api/userRoute",userRoute);


app.listen(PORT,()=>{
    console.log("Server is running on port 5000");
})