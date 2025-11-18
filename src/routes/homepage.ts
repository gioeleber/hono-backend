import { Context } from "hono";
import { sql } from "../postgres";
import { BlankEnv, BlankInput } from "hono/types";

export default async function getHomepage(
  ctx: Context<BlankEnv, "/", BlankInput>
) {
  try {
    // Eseguiamo una query semplice per verificare la connessione
    const result = await sql`SELECT version()`;

    return ctx.json({
      messaggio: "Benvenuto nella mia app Hono su Bun!",
      runtime: "Bun",
      database: "Connesso ✅",
      pg_version: result[0].version,
    });
  } catch (error) {
    console.error(error);
    return ctx.json(
      {
        messaggio: "Errore di connessione al DB",
        error: error,
      },
      500
    );
  }
}
