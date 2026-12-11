# DevOps Incident & Deploy OS — Demo App

Demo app for the **DevOps Incident & Deploy OS** Notion template.

This is example data for the template — the four services in the Notion
Services database map to the services in this repo. It is a demo, not
production code. Do not use it as-is in production.

## Services

| Service | Folder | Port | Health endpoint |
| --- | --- | --- | --- |
| checkout-api | `apps/checkout-api` | 3001 | `GET /health` |
| web-app | `apps/web-app` | 3000 | `GET /health` |
| auth-service | `apps/auth-service` | 3002 | `GET /health` |
| postgres-db | Postgres 16 (Docker Compose) | 5432 | `pg_isready` |

## Run it

```bash
cp .env.example .env
docker compose up --build
```

Then visit:

- Web app: http://localhost:3000
- Checkout API health: http://localhost:3001/health
- Auth service health: http://localhost:3002/health

Check all three health endpoints at once:

```bash
./scripts/health-check.sh
```

## Endpoints

- `GET /health` (all three apps) — returns `{"status":"ok","service":"<name>"}`
- `GET /checkout` (checkout-api) — mock checkout, returns a fake order id.
  It also runs a simulated database connection-pool check.
- `POST /login` (auth-service) — mock login, returns a fake token.
  Any username/password is accepted in this demo.

## CI

`.github/workflows/ci.yml` runs `npm ci` and a syntax check for each Node
app on every push.
