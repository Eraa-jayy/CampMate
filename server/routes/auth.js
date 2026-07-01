import { Router } from "express";
import bcrypt from "bcryptjs";
import db from "../db/connection.js";
import { generateToken } from "../middleware/auth.js";

const router = Router();

router.post("/register", (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: "Name, email, and password are required" });
  }

  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
  if (existing) {
    return res.status(409).json({ error: "Email already registered" });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  const colors = ["#4a6741", "#7a5c3e", "#3a6b7a", "#7a3a3a", "#5c4a7a", "#2d5a4a"];
  const bg = colors[Math.floor(Math.random() * colors.length)];

  const result = db
    .prepare(
      "INSERT INTO users (name, email, password, avatar_initials, avatar_bg) VALUES (?, ?, ?, ?, ?)"
    )
    .run(name, email, hashedPassword, initials, bg);

  const token = generateToken(result.lastInsertRowid);
  res.status(201).json({
    token,
    user: {
      id: result.lastInsertRowid,
      name,
      email,
      avatar_initials: initials,
      avatar_bg: bg,
    },
  });
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const token = generateToken(user.id);
  res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      avatar_initials: user.avatar_initials,
      avatar_bg: user.avatar_bg,
    },
  });
});

export default router;
