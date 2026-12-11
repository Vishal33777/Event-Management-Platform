const mongoose = require("mongoose");

let cachedConnection = null;

const connectDB = async () => {
  try {
    // Validate environment variable
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing");
    }

    // Reuse existing database connection
    if (mongoose.connection.readyState === 1) {
      return mongoose.connection;
    }

    // Prevent multiple simultaneous connections
    if (!cachedConnection) {
      cachedConnection = mongoose.connect(
        process.env.MONGO_URI,
        {
          serverSelectionTimeoutMS: 10000,
          maxPoolSize: 10,
        }
      );
    }

    const conn = await cachedConnection;

    console.log(
      `MongoDB connected: ${conn.connection.host}`
    );

    return conn.connection;

  } catch (error) {
    cachedConnection = null;

    console.error(
      "MongoDB connection failed:",
      error.message
    );

    throw error;
  }
};

module.exports = connectDB;