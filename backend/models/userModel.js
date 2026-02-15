const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    clerkId: { type: String, required: true, unique: true }, // always available

    email: {
      type: String,
      required: true,
      lowercase: true,
    },

    firstName: { type: String },
    lastName: { type: String },

    imageUrl: { type: String },  // profile image (Google/Apple/etc)

    phoneNumber: { type: String }, // if user has phone

    // optional: provider info (Google/Apple/etc.)
    provider: { type: String }, // "google", "apple", "github", "email_password"

    // timestamps: createdAt, updatedAt are auto-created
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
