import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    console.log("MONGODB_URI =", process.env.MONGODB_URI);

    const conn = await mongoose.connect(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/shopsphere'
    );

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database Connection Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;