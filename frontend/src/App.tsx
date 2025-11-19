import React, { useState, useEffect } from "react";
import styles from "./styles/app.module.scss";
const x = ["s", "m"];

function App() {
  const [data, setData] = useState<null | Record<string, any>>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Nota: 'localhost' qui funziona perché è il browser dell'utente che fa la richiesta,
    // non il container Docker.
    fetch("http://localhost:3000/")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className={styles.wrapper}>
      <h1>Frontend React su Bun 🍔</h1>
      <div>
        <h2>Stato del Backend:</h2>
        {x.map((xs) => (
          <p>{xs}</p>
        ))}
        {loading ? (
          <p>Caricamento...</p>
        ) : data ? (
          <div>
            <p>
              <strong>Messaggio:</strong> {data.messaggio}
            </p>
            <p>
              <strong>Runtime Backend:</strong> {data.runtime}
            </p>
            <p>
              <strong>DB Version:</strong> {data.pg_version}
            </p>
            <pre>{JSON.stringify(data, null, 2)}</pre>
          </div>
        ) : (
          <p className={styles["text-error"]}>
            Errore di connessione al backend
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
