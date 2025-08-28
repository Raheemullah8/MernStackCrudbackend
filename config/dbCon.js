import mongoose from "mongoose";

const connectDb = async ()=>{
    const dbUrl = process.env.Mongo_URL
    try {
     await mongoose.connect(dbUrl)
     .then(()=>{
        console.log("Database connected successfully");
     })
        
    } catch (error) {
        console.log(error.message,"Database not connected");
    }
}
export default connectDb;

