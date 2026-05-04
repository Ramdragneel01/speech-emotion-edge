import path from "node:path";

import { createApp } from "./app.js";

const port = Number(process.env.PORT || 8094);
const staticDir = path.resolve(process.cwd(), "dist");
const app = createApp(staticDir);

app.listen(port, () => {
  process.stdout.write(`speech-emotion-edge serving on http://localhost:${port}\n`);
});
