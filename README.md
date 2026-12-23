# Sedap demo

The app contains a React frontend and an Express API. The API also serves the built frontend, so one Render web service can host the full demo.

## Deploy

1. In Render, create a new Blueprint from this GitHub repository and apply `render.yaml`.
2. Render generates a unique admin password for the demo. Find it in the service's Environment settings; do not share it.
3. Open the service URL after deployment and sign in with `admin@sedap-demo.example` and the generated password.

The free service may sleep when idle, and its local SQLite database is temporary. Menu and order changes can be lost when the service restarts. Use this setup only for a demo, not for real customer or order data.

## Local development

Use Node.js 22.5 or later. Set `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in the environment before starting the backend. The database and demo menu/orders are created automatically on first startup.
