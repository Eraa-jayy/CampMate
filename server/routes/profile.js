import { Router } from "express";
import db from "../db/connection.js";
import { authenticateToken } from "../middleware/auth.js";

const router = Router();

router.get("/", authenticateToken, (req, res) => {
  const user = db.prepare("SELECT id, name, email, avatar, avatar_initials, avatar_bg, level, title, total_trips, total_miles, saved_spots FROM users WHERE id = ?").get(req.userId);
  if (!user) return res.status(404).json({ error: "User not found" });

  const tripHistory = db
    .prepare("SELECT * FROM user_trip_history WHERE user_id = ? ORDER BY created_at DESC")
    .all(req.userId);

  const savedLocations = db
    .prepare(`
      SELECT c.* FROM saved_locations sl
      JOIN campsites c ON c.id = sl.campsite_id
      WHERE sl.user_id = ?
    `)
    .all(req.userId);

  const savedImages = savedLocations.map((c) => c.image);

  res.json({
    ...user,
    badges: [
      { id: 1, title: "Explorer", sub: "Visited 10+ Parks", color: "#1e3a1a" },
      { id: 2, title: "Adventurer", sub: "250 Miles Hiked", color: "#2d5a27" },
      { id: 3, title: "Survivalist", sub: "Winter Camp Pro", color: "#1e3a1a" },
    ],
    trips: tripHistory.map((t) => ({
      id: t.id,
      month: t.month,
      nights: `${t.nights} Nights`,
      title: t.title,
      desc: t.description,
      imgs: [t.img1, t.img2].filter(Boolean),
    })),
    savedLocations: savedImages,
  });
});

export default router;
