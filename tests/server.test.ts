import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import request from "supertest";
import { afterAll, describe, expect, it } from "vitest";

import { createApp } from "../server/app.js";

let tempDir: string | null = null;

afterAll(async () => {
    if (tempDir) {
        await fs.rm(tempDir, { recursive: true, force: true });
    }
});

describe("server", () => {
    it("returns health and readiness", async () => {
        tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "ser-edge-"));
        await fs.writeFile(path.join(tempDir, "index.html"), "<html><body>ok</body></html>", "utf8");

        const app = createApp(tempDir);

        const health = await request(app).get("/health");
        const ready = await request(app).get("/ready");

        expect(health.status).toBe(200);
        expect(ready.status).toBe(200);
        expect(health.body.status).toBe("ok");
        expect(ready.body.status).toBe("ready");
    });

    it("serves index fallback", async () => {
        tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "ser-edge-"));
        await fs.writeFile(path.join(tempDir, "index.html"), "<html><body>SPA</body></html>", "utf8");

        const app = createApp(tempDir);
        const response = await request(app).get("/some/route");

        expect(response.status).toBe(200);
        expect(response.text).toContain("SPA");
    });
});
