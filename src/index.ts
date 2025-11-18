import { Hono } from "hono";

import getHomepage from "./routes/homepage";

const app = new Hono();

app.get("/", getHomepage);

const port = 3000;
console.log(`Server in ascolto su http://localhost:${port}`);

// Bun esegue il server nativamente esportando questo oggetto
export default {
  port,
  fetch: app.fetch,
};
