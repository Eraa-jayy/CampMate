import { Router } from "express";
import db from "../db/connection.js";
import { authenticateToken } from "../middleware/auth.js";

const router = Router();

router.get("/", authenticateToken, (req, res) => {
  const trips = db
    .prepare("SELECT * FROM trips WHERE user_id = ? ORDER BY created_at DESC")
    .all(req.userId);
  res.json(trips);
});

router.get("/:id", authenticateToken, (req, res) => {
  const trip = db.prepare("SELECT * FROM trips WHERE id = ? AND user_id = ?").get(req.params.id, req.userId);
  if (!trip) return res.status(404).json({ error: "Trip not found" });

  const days = db
    .prepare("SELECT * FROM trip_days WHERE trip_id = ? ORDER BY day_number")
    .all(req.params.id);
  const crew = db
    .prepare("SELECT * FROM trip_crew WHERE trip_id = ?")
    .all(req.params.id);
  const gear = db
    .prepare("SELECT * FROM trip_gear WHERE trip_id = ?")
    .all(req.params.id);

  res.json({ ...trip, days, crew, gear });
});

router.post("/", authenticateToken, (req, res) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });

  const result = db
    .prepare("INSERT INTO trips (user_id, title, description) VALUES (?, ?, ?)")
    .run(req.userId, title, description || "");

  const trip = db.prepare("SELECT * FROM trips WHERE id = ?").get(result.lastInsertRowid);
  res.status(201).json(trip);
});

router.post("/:id/days", authenticateToken, (req, res) => {
  const { title, time, description, img } = req.body;
  const maxDay = db
    .prepare("SELECT MAX(day_number) as max FROM trip_days WHERE trip_id = ?")
    .get(req.params.id);
  const dayNumber = (maxDay?.max || 0) + 1;

  const result = db
    .prepare("INSERT INTO trip_days (trip_id, day_number, title, time, description, img) VALUES (?, ?, ?, ?, ?, ?)")
    .run(req.params.id, dayNumber, title, time, description, img);

  const day = db.prepare("SELECT * FROM trip_days WHERE id = ?").get(result.lastInsertRowid);
  res.status(201).json(day);
});

router.post("/:id/crew", authenticateToken, (req, res) => {
  const { name, role } = req.body;
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  const colors = ["#4a6741", "#7a5c3e", "#3a6b7a", "#7a3a3a", "#5c4a7a"];
  const bg = colors[Math.floor(Math.random() * colors.length)];

  const result = db
    .prepare("INSERT INTO trip_crew (trip_id, name, role, avatar, avatar_bg, confirmed) VALUES (?, ?, ?, ?, ?, 0)")
    .run(req.params.id, name, role || "", initials, bg);

  const member = db.prepare("SELECT * FROM trip_crew WHERE id = ?").get(result.lastInsertRowid);
  res.status(201).json(member);
});

router.patch("/gear/:id", authenticateToken, (req, res) => {
  const { checked } = req.body;
  db.prepare("UPDATE trip_gear SET checked = ? WHERE id = ?").run(checked ? 1 : 0, req.params.id);
  const item = db.prepare("SELECT * FROM trip_gear WHERE id = ?").get(req.params.id);
  res.json(item);
});

export default router;
