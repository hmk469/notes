import mongoose from "mongoose";

const connectDB = async () => {
    try{
        mongoose.connect(process.env.MONGO_URL,{
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("Database connected successfully");
    }   catch(err){
        console.error("Database connection error:", err);
        process.exit(1);
    }
}
export {connectDB};