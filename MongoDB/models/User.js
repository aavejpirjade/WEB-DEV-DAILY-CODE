const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
    },

    email: {
      type: String,
      required: true,
      unique: true, // No two users can share the same email
    },

    age: {
      type: Number,
      default: 18, // Used automatically if age isn't provided
    },

    role: {
      type: String,
      default: "student",
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt automatically
  },
);

const User = mongoose.model("User", userSchema);

module.exports = User;
