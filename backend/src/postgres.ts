import postgres from "postgres";

// Configurazione connessione Database
// Le variabili d'ambiente verranno passate da Docker Compose
export const sql = postgres({
  host: process.env.DB_HOST,
  port: 5432,
  database: process.env.DB_NAME,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});
