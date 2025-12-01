# Rexall Payments – Next.js + Cloud SQL

Responsive Next.js experience that recreates the https://payments.rexall.ca/ portal and persists
submitted payment metadata in Google Cloud SQL (MySQL). The UI mirrors the Rexall brand (teal-focused
hero, payment form, reassurance cards) while offering a modern React-based implementation suitable
for deployment on Vercel, Cloud Run, or App Engine.

## Features

- App Router + Tailwind v4 styling, fully responsive layout
- Client-side payment form with inline validation and status messaging
- `/api/payments` route validates payloads via `zod` and writes to Cloud SQL
- MySQL connection pooling with optional Unix socket support for the Cloud SQL Proxy/Connector
- Clear deployment + schema instructions, including `.env.example`

## Prerequisites

- Node.js 18.18+ (Next.js 16 recommends Node 20 LTS)
- Google Cloud project with a Cloud SQL for MySQL instance
- Credentials with permission to connect and write to the target database

## Getting Started

```bash
cd rexall-payments
npm install
cp .env.example .env.local
# fill in DB_* and CLOUD_SQL_* values
npm run dev
```

The development server runs at [http://localhost:3000](http://localhost:3000). The Tailwind watcher
and Next.js Hot Refresh will rebuild UI changes automatically.

## Database & Cloud SQL Setup

1. **Create the database** (skip if already provisioned):

   ```bash
   gcloud sql databases create rexall_payments --instance=<instance-name>
   ```

2. **Create a service account / user** with least-privilege access and note its username/password.

3. **Create the ledger table** (run via the Cloud SQL console, the proxy, or any MySQL client):

   ```sql
   CREATE TABLE IF NOT EXISTS payments (
     id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
     invoice_number VARCHAR(64) NOT NULL,
     store_number VARCHAR(32) NULL,
     customer_name VARCHAR(120) NOT NULL,
     email VARCHAR(255) NOT NULL,
     phone VARCHAR(40) NULL,
     amount_cents INT NOT NULL,
     payment_method VARCHAR(40) NOT NULL,
     notes TEXT NULL,
     created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
     PRIMARY KEY (id),
     KEY invoice_number_idx (invoice_number)
   ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
   ```

4. **Expose the instance** using one of the supported approaches:

   - _Preferred_: run the [Cloud SQL Auth Proxy](https://cloud.google.com/sql/docs/mysql/sql-proxy)
     locally or in your deployment environment and set `CLOUD_SQL_CONNECTION_NAME`.
   - _Alternative_: use a private/public IP and set `DB_HOST` + `DB_PORT`.

5. **Populate environment variables** in `.env.local` (local) or platform secrets (prod):

   ```
   DB_USER=<sql-user>
   DB_PASSWORD=<password>
   DB_NAME=rexall_payments
   # choose one of the connection options
   CLOUD_SQL_CONNECTION_NAME=project:region:instance
   # or
   DB_HOST=10.0.0.12
   DB_PORT=3306
   ```

When these variables are present, `/api/payments` will insert each request into the `payments` table.
Missing variables produce a descriptive 500 response to avoid silent failures.

## Deployment Notes

- **Vercel**: add the environment variables in “Project Settings → Environment Variables” and deploy
  with the Cloud SQL connector (requires the proxy running as a sidecar or using the public IP).
- **Cloud Run / App Engine**: mount the Cloud SQL connection via the respective connector and expose
  the instance using `CLOUD_SQL_CONNECTION_NAME`.

After deployment run `npm run build` once locally or let the platform build step do it for you.

## Project Structure

- `src/app/page.tsx` – marketing hero, support cards, and layout
- `src/components/payment-form.tsx` – interactive payment form
- `src/app/api/payments/route.ts` – POST endpoint running zod validation + DB insert
- `src/lib/db.ts` – Cloud SQL connection pool factory
- `src/lib/payments.ts` – Payment persistence helper

## Useful Scripts

| Command        | Description                         |
| -------------- | ----------------------------------- |
| `npm run dev`  | Start Next.js dev server            |
| `npm run lint` | Run ESLint (Next + Tailwind rules)  |
| `npm run build`| Production build (includes linting) |

## Troubleshooting

- **ECONNREFUSED / ENOENT** – verify the proxy is running or host/port values are reachable.
- **`Missing required environment variable`** – `.env.local` is incomplete; copy `.env.example`.
- **Timeouts on deploy** – reduce `DB_CONNECTION_LIMIT`, especially on serverless targets.
