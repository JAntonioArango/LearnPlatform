const express = require("express");
const jwt = require("jsonwebtoken");
const verifyToken = require("../middleware/auth");

const { JWT_SECRET, JWT_EXPIRES_IN } = require("../config");

const router = express.Router();

// In-memory data store: key = username, value = user object
const users = new Map();

// ─── POST /api/users ─── Register ───────────────────────────────────────────
router.post("/users", (req, res) => {
  const { username, password, email, lastName, dateOfBirth, address } =
    req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ message: "Username and password are required." });
  }

  if (users.has(username)) {
    return res.status(409).json({ message: "Username already exists." });
  }

  const newUser = {
    username,
    password,
    email: email || "",
    lastName: lastName || "",
    dateOfBirth: dateOfBirth || "",
    address: address || "",
    active: true,
  };

  users.set(username, newUser);

  const { password: _pw, ...userWithoutPassword } = newUser;
  return res
    .status(201)
    .json({ message: "User created successfully.", user: userWithoutPassword });
});

// ─── POST /api/login ─── Login ───────────────────────────────────────────────
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ message: "Username and password are required." });
  }

  const user = users.get(username);

  if (!user || user.password !== password) {
    return res.status(401).json({ message: "Invalid username or password." });
  }

  const token = jwt.sign({ username: user.username }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });

  const { password: _pw, ...userWithoutPassword } = user;
  return res.status(200).json({ token, user: userWithoutPassword });
});

// ─── PUT /api/users/:username/password ─── Change Password ──────────────────
router.put("/users/:username/password", verifyToken, (req, res) => {
  const { username } = req.params;
  const { currentPassword, newPassword } = req.body;

  if (req.user.username !== username) {
    return res
      .status(403)
      .json({ message: "You can only change your own password." });
  }

  if (!currentPassword || !newPassword) {
    return res
      .status(400)
      .json({ message: "currentPassword and newPassword are required." });
  }

  const user = users.get(username);
  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  if (user.password !== currentPassword) {
    return res.status(401).json({ message: "Current password is incorrect." });
  }

  user.password = newPassword;
  users.set(username, user);

  return res.status(200).json({ message: "Password changed successfully." });
});

// ─── PUT /api/users/:username ─── Update Profile ────────────────────────────
router.put("/users/:username", verifyToken, (req, res) => {
  const { username } = req.params;

  if (req.user.username !== username) {
    return res
      .status(403)
      .json({ message: "You can only update your own profile." });
  }

  const user = users.get(username);
  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  const { email, lastName, dateOfBirth, address, active } = req.body;

  if (email !== undefined) user.email = email;
  if (lastName !== undefined) user.lastName = lastName;
  if (dateOfBirth !== undefined) user.dateOfBirth = dateOfBirth;
  if (address !== undefined) user.address = address;
  if (active !== undefined) user.active = active;

  users.set(username, user);

  const { password: _pw, ...userWithoutPassword } = user;
  return res
    .status(200)
    .json({
      message: "Profile updated successfully.",
      user: userWithoutPassword,
    });
});

// ─── DELETE /api/users/:username ─── Delete Account ─────────────────────────
router.delete("/users/:username", verifyToken, (req, res) => {
  const { username } = req.params;

  if (req.user.username !== username) {
    return res
      .status(403)
      .json({ message: "You can only delete your own account." });
  }

  if (!users.has(username)) {
    return res.status(404).json({ message: "User not found." });
  }

  users.delete(username);
  return res.status(200).json({ message: "Account deleted successfully." });
});

module.exports = router;
