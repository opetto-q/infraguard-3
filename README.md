# InfraGuard: Nginx Gateway & Handling Failures

A beginner-friendly Docker Compose project with one Nginx address, a React page, an Express quotes API, and PostgreSQL.

## Getting started

You need Docker Desktop with Docker Compose. Copy the example environment file and start the app:

```powershell
Copy-Item .env.example .env
docker compose up -d --build
```

Open **http://localhost:8080**. Nginx is the only published app port. The browser gets the page from `web`, and `/api/` requests go to `quotes-api`.

See what is running:

```powershell
docker compose ps
docker compose logs -f nginx
```

Stop the project when you are done:

```powershell
docker compose down
```

Your database data stays in a Docker volume. `docker compose down -v` deletes that data.

## Try the failure demo

1. Open http://localhost:8080 and confirm a quote appears.
2. Stop only the API: `docker compose stop quotes-api`.
3. Refresh the page. It should show **“quotes are unavailable right now”** after a short timeout.
4. Start the API again: `docker compose start quotes-api`.
5. Wait for it to become healthy, then refresh. Quotes should work again.

The API and web containers have restart policies and health checks. A health check reports whether a container is ready; it does not restart an unhealthy container by itself. The restart policy handles a process that exits.

## Try an invalid API request

Nginx removes the `/api` part before forwarding a request. Send an empty quote through the gateway:

```powershell
curl.exe -i -X POST http://localhost:8080/api/quote -H "Content-Type: application/json" -d '{"quote":"","author":"","categoryId":1}'
```

The API returns HTTP `400` and a JSON error. Database failures return HTTP `500` with a JSON message.

## Stretch goal: run two API copies

Scale the API service to two containers:

```powershell
docker compose up -d --scale quotes-api=2
```

Send several requests and look at the `X-API-Upstream` response header to see which API container IP answered:

```powershell
curl.exe -i http://localhost:8080/api/health
```

Repeat the command. Docker DNS and Nginx refresh the API addresses regularly, so requests can reach either copy. The header helps you see the selected upstream. Return to one copy with `docker compose up -d --scale quotes-api=1`.

## Development mode

The development stack uses the same services with hot reload. It has its own gateway at **http://localhost:8082**:

```powershell
docker compose -f docker-compose.dev.yaml up -d --build
```

Stop it with `docker compose -f docker-compose.dev.yaml down`.

## Project map

```text
nginx/                 Gateway rules for production and development
web/                   React page and friendly API failure message
quotes-api/            Express API, health endpoint, and JSON errors
db/init/               Database schema and starter quotes
docker-compose.yaml    Main stack (gateway at port 8080)
```
