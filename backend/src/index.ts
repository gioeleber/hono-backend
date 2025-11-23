import { Hono } from "hono";
import { cors } from "hono/cors";
import getHomepage from "./routes/homepage.js";

const app = new Hono();

// Abilita CORS per tutte le rotte
app.use("/*", cors());
app.get("/", getHomepage);

// Bun esegue il server nativamente esportando questo oggetto
export default {
  port: 3000,
  fetch: app.fetch,
};
