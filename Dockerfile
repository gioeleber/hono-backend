# Usa l'immagine ufficiale di Bun
FROM oven/bun:1 AS base
WORKDIR /usr/src/app

# Copia i file di configurazione delle dipendenze
COPY package.json bun.lockb* ./

# Installa le dipendenze (ci --production salta le devDependencies)
RUN bun install --production

# Copia il codice sorgente
COPY src/* .env ./

# Espone la porta
EXPOSE 3000

# Comando di avvio
CMD ["bun", "run", "index.ts"]