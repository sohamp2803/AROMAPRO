import mongoose from "mongoose";

const connectDB = async () => {
  const uri = process.env.MONGO_URI?.trim();
  if (!uri) {
    throw new Error(
      "MONGO_URI is not set. Check that backend/.env exists and defines MONGO_URI with no spaces in the name.",
    );
  }
  try {
    await mongoose.connect(uri);
    console.log("MONGODB CONNECTED");
  } catch (error) {
    console.log(error.message);
    throw error;
  }
};

export default connectDB;
