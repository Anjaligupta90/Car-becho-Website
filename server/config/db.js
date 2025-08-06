import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log("🔍 Connecting to MongoDB...");
    console.log("MongoDB URL:", process.env.MONGODB_URL); // ✅ Debug

    const conn = await mongoose.connect(process.env.MONGODB_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Failed: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
