# InfraGuard

A containerized quotes application built with React, Express, and PostgreSQL, orchestrated using Docker Compose.

## Screenshot

![Screenshot](img/1.png)
![Screenshot](img/2.png)

## Tech Stack

- Frontend: React, Vite, Nginx
- Backend: Node.js, Express, TypeScript
- Database: PostgreSQL
- Database UI: Adminer
- Infrastructure: Docker, Docker Compose

## Project Structure

```text
infraguard/
├── db/
│   └── init/
│       ├── 01-schema.sql
│       └── 02-seed.sql
├── quotes-api/
│   └── Dockerfile
├── web/
│   └── Dockerfile
├── .env.example
├── docker-compose.yaml
└── .gitignore
```

## Environment Setup

Create `.env` from the example file:

```bash
cp .env.example .env
```

Configure the required environment variables. Do not commit `.env` to Git.

## Run with Docker Compose

Build and start all services:

```bash
docker compose up -d --build
```

Access the application:

- Web: http://localhost:3000
- API: http://localhost:5000
- Adminer: http://localhost:8080

## Services

- `web`: React frontend served by Nginx.
- `quotes-api`: Express REST API.
- `db`: PostgreSQL database with persistent named volume storage.
- `adminer`: Web-based database management interface.

## Features

- Retrieve random quotes and quotes by ID.
- Browse quote categories.
- Submit new quotes through the web form.
- Store quotes in PostgreSQL.
- Initialize database tables and seed data automatically on first database creation.
- Persist database data using a named volume.
- Wait for database healthcheck before starting the API.

## API Endpoints

| Method | Endpoint     | Description        |
| ------ | ------------ | ------------------ |
| GET    | `/quote`     | Get a random quote |
| GET    | `/quote/:id` | Get a quote by ID  |
| GET    | `/category`  | Get all categories |
| POST   | `/quote`     | Create a quote     |

## Manage Containers

Check service status:

```bash
docker compose ps
```

View logs:

```bash
docker compose logs -f
```

View API logs:

```bash
docker compose logs -f quotes-api
```

Restart services:

```bash
docker compose restart
```

Stop and remove containers and networks:

```bash
docker compose down
```

Start the stack again:

```bash
docker compose up -d
```

Rebuild and start after code or Dockerfile changes:

```bash
docker compose up -d --build
```

Remove containers, networks, and database volume:

```bash
docker compose down -v
```

Warning: `docker compose down -v` permanently deletes the persisted database data.

Database data survives `docker compose down` followed by `docker compose up`, because the named volume is preserved.
