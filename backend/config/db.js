// gbIzaxd0Unv3X7GL  - harshikatks11_db_user
// mongosh "mongodb+srv://cluster0.5b1jsbo.mongodb.net/" --apiVersion 1 --username harshikatks11_db_user --password gbIzaxd0Unv3X7GL

import mongoose from "mongoose";

const connectDB=async()=>{
    try{
        await
        mongoose.connect((process.env.MONGO_URI));
        console.log("MongoDB Connector");
    }catch(error){
       console.error(error);
       process.exit(1); 
    }
};

export default connectDB;