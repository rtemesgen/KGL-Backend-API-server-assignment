const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const registerUser = async (req, res, next) => {
  try {
    const { username, email, password, role } = req.body;

    const usersCount = await User.countDocuments();
    if (usersCount > 0 && (!req.user || req.user.role !== "Manager")) {
      console.log("register blocked: non-manager attempted to create user");
      return res.status(403).json({ message: "Only managers can create users" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      console.log("register failed: email already in use");
      return res.status(409).json({ message: "Email already in use" });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, passwordHash, role });
    console.log(`register successful: ${user.email} (${user.role})`);
    return res.status(201).json({ id: user._id, username: user.username, email: user.email, role: user.role });
  } catch (err) {
    return next(err);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      console.log("login failed: user not found");
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      console.log("login failed: password mismatch");
      return res.status(401).json({ message: "Invalid credentials" });
    }
    console.log(`login successful: ${user.email} (${user.role})`);

    const token = jwt.sign({ sub: user._id, role: user.role }, process.env.JWT_SECRET || "", {
      expiresIn: "2h"
    });

    return res.status(200).json({ token, role: user.role });
  } catch (err) {
    return next(err);
  }
};

const getMe = async (req, res) => {
 
  return res.json({ id: req.user._id, username: req.user.username, email: req.user.email, role: req.user.role });
  
};

module.exports = { registerUser, loginUser, getMe };
