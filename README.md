# InfraGuard Week 3

Nginx gateway and failure handling for the quotes app.

![Demo 1](img/1.gif)
![Demo 2](img/2.gif)

## Getting started

Copy `.env.example` to `.env` and fill in the database values. Then run

```powershell
Copy-Item .env.example .env
docker compose up -d --build
```

Open http://localhost:8080. Nginx sends `/` to web and `/api/` to quotes-api.

## Failure demo

1. Open the app and see a quote.
2. Stop the API

```powershell
docker compose stop quotes-api
```

3. Refresh the page. It shows **quotes are unavailable right now**.
4. Start the API and refresh again

```powershell
docker compose start quotes-api
```

## API errors

An empty quote returns JSON with status `400`. Database errors return status `500` with a message.

## Stretch goal

Run two API copies

```powershell
docker compose up -d --scale quotes-api=2
```

Repeat this request and compare the `X-API-Upstream` header to see which copy answered

```powershell
curl.exe -i http://localhost:8080/api/health
```

## Stop

```powershell
docker compose down
```

## Internship

This project was built during the remote [DevOps internship](https://www.skill-me-intern.in/internships/devops?utm_source=github&utm_medium=readme&utm_campaign=project_readme) at [SkillMe](https://www.skill-me-intern.in/?utm_source=github&utm_medium=readme). Each weekly milestone was reviewed and approved by the SkillMe team.

[![SkillMe DevOps internship](https://img.shields.io/static/v1?label=SkillMe&message=DevOps%20internship&color=4f46e5)](https://www.skill-me-intern.in/portfolio.html?student_id=607)

Verified Proof of Work: https://www.skill-me-intern.in/portfolio.html?student_id=607
