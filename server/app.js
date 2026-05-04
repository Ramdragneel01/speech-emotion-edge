import express from "express";
import path from "node:path";

export function createApp(staticDir) {
  const app = express();
  const resolvedStaticDir = staticDir ?? path.resolve(process.cwd(), "dist");

  app.get("/health", (_req, res) => {
    res.json({ status: "ok", service: "speech-emotion-edge" });
  });

  app.get("/ready", (_req, res) => {
    res.json({ status: "ready" });
  });

  app.use(express.static(resolvedStaticDir));

  app.get("*", (_req, res) => {
    res.sendFile(path.join(resolvedStaticDir, "index.html"));
  });

  return app;
}
