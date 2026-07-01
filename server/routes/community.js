import { Router } from "express";
import db from "../db/connection.js";
import { authenticateToken } from "../middleware/auth.js";

const router = Router();

router.get("/posts", (req, res) => {
  const posts = db
    .prepare("SELECT * FROM community_posts ORDER BY created_at DESC")
    .all();
  res.json(posts);
});

router.get("/posts/featured", (req, res) => {
  const post = db
    .prepare("SELECT * FROM community_posts ORDER BY likes DESC LIMIT 1")
    .get();
  res.json(post || null);
});

router.get("/explorers", (req, res) => {
  const explorers = db.prepare("SELECT * FROM community_explorers").all();
  res.json(explorers);
});

router.post("/posts/:id/like", authenticateToken, (req, res) => {
  const existing = db
    .prepare("SELECT id FROM community_likes WHERE user_id = ? AND post_id = ?")
    .get(req.userId, req.params.id);

  if (existing) {
    db.prepare("DELETE FROM community_likes WHERE id = ?").run(existing.id);
    db.prepare("UPDATE community_posts SET likes = MAX(0, likes - 1) WHERE id = ?").run(req.params.id);
  } else {
    db.prepare("INSERT INTO community_likes (user_id, post_id) VALUES (?, ?)").run(req.userId, req.params.id);
    db.prepare("UPDATE community_posts SET likes = likes + 1 WHERE id = ?").run(req.params.id);
  }

  const post = db.prepare("SELECT * FROM community_posts WHERE id = ?").get(req.params.id);
  const liked = !!existing;
  res.json({ ...post, liked: !liked });
});

export default router;
