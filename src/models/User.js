const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, minlength: 2, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["Manager", "SalesAgent"], required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
