import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const DbCon=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDb is connected succedfully");
    } catch(error) {
        console("Connection failed ", error);
    }
}

export default DbCon;