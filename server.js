/**
 * server.js – Express wrapper for Render deployment
 * Vercel pe ye file ignore hoti hai (api/ folder use hota hai directly)
 */


import express    from "express";
import cors       from "cors";

// ── route handlers ──────────────────────────────────────────────────────
import allcourses from "./api/allcourses.js";
import mycourses  from "./api/mycourses.js";
import subjects   from "./api/subjects.js";
import topics     from "./api/topics.js";
import concepts   from "./api/concepts.js";
import content    from "./api/content.js";
import video      from "./api/video.js";
import tests      from "./api/tests.js";
import questions  from "./api/questions.js";

const app  = express();
const PORT = process.env.PORT || 3000;

// ── middleware ──────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// request logger
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// ── health check ────────────────────────────────────────────────────────
app.get("/", (_req, res) => {
  res.json({
    status:  "ok",
    name:    "Disha API",
    version: "1.0.0",
    routes: [
      "GET /api/allcourses",
      "GET /api/mycourses?user=0",
      "GET /api/subjects?courseid=&user=0",
      "GET /api/topics?courseid=&subjectid=&user=0",
      "GET /api/concepts?courseid=&subjectid=&topicid=&user=0",
      "GET /api/content?courseid=&subjectid=&topicid=&conceptid=&user=0",
      "GET /api/video?video_id=&course_id=&user=0",
      "GET /api/tests?testseriesid=&subject_id=&user=0",
      "GET /api/questions?url=",
    ],
  });
});

app.get("/health", (_req, res) => res.json({ status: "ok" }));

// ── API routes ──────────────────────────────────────────────────────────
app.get("/api/allcourses", allcourses);
app.get("/api/mycourses",  mycourses);
app.get("/api/subjects",   subjects);
app.get("/api/topics",     topics);
app.get("/api/concepts",   concepts);
app.get("/api/content",    content);
app.get("/api/video",      video);
app.get("/api/tests",      tests);
app.get("/api/questions",  questions);

// ── 404 handler ─────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ── global error handler ────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

// ── start ───────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Disha API running on port ${PORT}`);
});
