import express from "express";
import cors from "cors";
import { setupDatabase } from "./db/setup.js";

import campsitesRouter from "./routes/campsites.js";
import tripsRouter from "./routes/trips.js";
import communityRouter from "./routes/community.js";
import checklistsRouter from "./routes/checklists.js";
import profileRouter from "./routes/profile.js";
import authRouter from "./routes/auth.js";

const app = express();
const PORT = process.env.PORT || 3001;

setupDatabase();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/campsites", campsitesRouter);
app.use("/api/trips", tripsRouter);
app.use("/api/community", communityRouter);
app.use("/api/checklists", checklistsRouter);
app.use("/api/profile", profileRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`CampMate API running on http://localhost:${PORT}`);
});
