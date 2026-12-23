// backend/src/config/db.js
const mongoose = require('mongoose');

let connectionPromise;

mongoose.connection.on("disconnected", () => {
  connectionPromise = null;
});

const connectDB = () => {
  if (mongoose.connection.readyState === 1) {
    return Promise.resolve(mongoose.connection);
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  const uri = process.env.MONGO_URI || process.env.DATABASE_URL;
  if (!uri) {
    return Promise.reject(
      new Error("MONGO_URI or DATABASE_URL is not defined in environment variables.")
    );
  }

  connectionPromise = mongoose.connect(uri)
    .then(() => {
      console.log("MongoDB Connected Successfully!!");
      return mongoose.connection;
    })
    .catch((error) => {
      connectionPromise = null;
      throw error;
    });

  return connectionPromise;
};

module.exports = connectDB;