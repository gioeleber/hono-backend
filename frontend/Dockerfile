FROM oven/bun:1 AS base
WORKDIR /app

# Copia i file di dipendenza
COPY package.json bun.lockb* ./

# Installa le dipendenze con Bun
RUN bun install

# Copia il resto del codice
COPY . ./

# Vite usa la porta 5173 di default
EXPOSE 5173

# --host permette di accedere al server dall'esterno del container
CMD ["bun", "run", "dev", "--host"]