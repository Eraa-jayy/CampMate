import { Router } from "express";
import db from "../db/connection.js";

const router = Router();

router.get("/templates", (req, res) => {
  const templates = db.prepare("SELECT * FROM checklist_templates").all();
  const result = templates.map((t) => {
    const items = db
      .prepare("SELECT * FROM checklist_items WHERE template_id = ?")
      .all(t.id);
    return { ...t, items };
  });
  res.json(result);
});

router.post("/templates/:id/items", (req, res) => {
  const { label } = req.body;
  if (!label) return res.status(400).json({ error: "Label is required" });

  const result = db
    .prepare("INSERT INTO checklist_items (template_id, label, checked) VALUES (?, ?, 0)")
    .run(req.params.id, label);

  const item = db.prepare("SELECT * FROM checklist_items WHERE id = ?").get(result.lastInsertRowid);
  res.status(201).json(item);
});

router.patch("/items/:id", (req, res) => {
  const { checked } = req.body;
  db.prepare("UPDATE checklist_items SET checked = ? WHERE id = ?").run(checked ? 1 : 0, req.params.id);
  const item = db.prepare("SELECT * FROM checklist_items WHERE id = ?").get(req.params.id);
  res.json(item);
});

router.delete("/items/:id", (req, res) => {
  db.prepare("DELETE FROM checklist_items WHERE id = ?").run(req.params.id);
  res.json({ success: true });
});

export default router;
