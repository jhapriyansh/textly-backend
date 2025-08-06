const mongoose = require("mongoose");
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log(
      `Connected to MongoDB: ${mongoose.connection.host}`.bgGreen.white
    );
  } catch (error) {
    console.log(error);
  }
};
module.exports = connectDB;