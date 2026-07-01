import { Router } from "express";
import db from "../db/connection.js";

const router = Router();

router.get("/", (req, res) => {
  const campsites = db.prepare("SELECT * FROM campsites ORDER BY rating DESC").all();
  const parsed = campsites.map((c) => ({
    ...c,
    tags: JSON.parse(c.tags || "[]"),
    facilities: JSON.parse(c.facilities || "[]"),
  }));
  res.json(parsed);
});

router.get("/:id", (req, res) => {
  const campsite = db.prepare("SELECT * FROM campsites WHERE id = ?").get(req.params.id);
  if (!campsite) return res.status(404).json({ error: "Campsite not found" });
  campsite.tags = JSON.parse(campsite.tags || "[]");
  campsite.facilities = JSON.parse(campsite.facilities || "[]");
  res.json(campsite);
});

router.get("/:id/reviews", (req, res) => {
  const reviews = db
    .prepare("SELECT * FROM reviews WHERE campsite_id = ? ORDER BY created_at DESC")
    .all(req.params.id);
  res.json(reviews);
});

router.post("/:id/reviews", (req, res) => {
  const { name, rating, comment } = req.body;
  if (!name || !rating || !comment) {
    return res.status(400).json({ error: "Name, rating, and comment are required" });
  }
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  const colors = ["#92400e", "#9f1239", "#4a6741", "#7a5c3e", "#2d5a4a", "#3a6b7a"];
  const bg = colors[Math.floor(Math.random() * colors.length)];
  const time = "Just now";

  const result = db
    .prepare(
      "INSERT INTO reviews (campsite_id, name, rating, comment, time, avatar, avatar_bg) VALUES (?, ?, ?, ?, ?, ?, ?)"
    )
    .run(req.params.id, name, rating, comment, time, initials, bg);

  db.prepare(
    "UPDATE campsites SET review_count = review_count + 1 WHERE id = ?"
  ).run(req.params.id);

  const review = db.prepare("SELECT * FROM reviews WHERE id = ?").get(result.lastInsertRowid);
  res.status(201).json(review);
});

export default router;
