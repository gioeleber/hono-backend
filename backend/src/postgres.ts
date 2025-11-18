import postgres from "postgres";

// Configurazione connessione Database
// Le variabili d'ambiente verranno passate da Docker Compose
export const sql = postgres({
  host: process.env.DB_HOST || "db",
  port: 5432,
  database: process.env.DB_NAME || "hono_db",
  username: process.env.DB_USER || "user",
  password: process.env.DB_PASSWORD || "password",
});
