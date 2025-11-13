# CHAP-APP Server

Environment variables:

- `PORT` (default 4000)
- `CLIENT_ORIGIN` (default http://localhost:5173)
- `DATABASE_URL` (e.g. postgres://user:pass@localhost:5432/chap_app)
- or separate PG vars when `DATABASE_URL` is empty: `PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD`, `PGDATABASE`
- `PGSSL` set to `true` if your Postgres requires SSL
- `JWT_SECRET` for signing auth tokens

Quick start:

1) Install dependencies

```bash
cd server
npm install
```

2) Create a Postgres database and set `DATABASE_URL` in a `.env` file
   Alternatively, set `PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD`, `PGDATABASE`.

3) Run the server (it auto-creates tables and seeds default rooms)

```bash
npm run dev
```


