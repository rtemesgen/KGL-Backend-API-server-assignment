const mongoose = require("mongoose");

const connectDb = async () => {
  const uri = process.env.DATABASE_URI;
  if (!uri) {
    throw new Error("DATABASE_URI is not set");
  }

  await mongoose.connect(uri);
  return mongoose.connection;
};

module.exports = connectDb;
