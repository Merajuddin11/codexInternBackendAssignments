import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    const response = await mongoose.connect(process.env.MONGO_URI);
    console.log("db connected succesfully!");
  } catch (err) {
    console.log(err);
  }
};

export default connectDB;
