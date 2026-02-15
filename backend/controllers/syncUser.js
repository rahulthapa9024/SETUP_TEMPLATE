const User = require("../models/userModel"); // your mongoose model// POST /auth/clerk
const userSync = async(req, res) => {
  try {
    const {
      clerkId,
      email,
      firstName,
      lastName,
      imageUrl,
      phoneNumber,
      provider,
    } = req.body;
    
    if (!clerkId || !email) {
      return res.status(400).json({ message: "clerkId and email are required" });
    }

    // 1️⃣ Check if user already exists
    let user = await User.findOne({ clerkId });

    if (user) {
      return res.status(200).json({
        message: "User already exists",
        user,
      });
    }

    // 2️⃣ Create new user
    user = await User.create({
      clerkId,
      email,
      firstName,
      lastName,
      imageUrl,
      phoneNumber,
      provider,
    });

    return res.status(201).json({
      message: "User created successfully",
      user,
    });

  } catch (error) {
    console.error("Error in Clerk auth:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

module.exports = userSync
