import { Hono } from "hono";
import { cors } from "hono/cors";
import getHomepage from "./routes/homepage.js";

const app = new Hono();

// Abilita CORS per tutte le rotte
app.use("/*", cors());
app.get("/", getHomepage);

const port = "3000";
console.log(`Server in ascolto su http://localhost:${port}`);

// Bun esegue il server nativamente esportando questo oggetto
export default {
  port,
  fetch: app.fetch,
};
