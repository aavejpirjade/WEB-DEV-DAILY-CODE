const User = require("../models/User");

// CREATE
async function createUser(req, res) {
  try {
    // Style 1: Build an instance, then save()
    const user = new User(req.body);

    await user.save();

    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

// READ - All Users
async function getAllUsers(req, res) {
  try {
    const users = await User.find();

    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// READ - User by ID
async function getUserById(req, res) {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
};
