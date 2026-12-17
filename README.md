# portfolio (React + Django REST Framework)

A dark-first developer portfolio with a React (Vite) frontend and a Django + DRF backend.

**The site never depends on the backend to load.** The content is bundled into the React app. If the
Django server is asleep (free hosting), visitors still see everything, and the contact form shows a
mailto fallback. When the backend is awake, it adds: content editable in `/admin`, a contact form that
saves messages, and a resume download counter.

```
rohit-portfolio/
├─ frontend/   React 18 + Vite + React Router (home page + one case-study page per project)
├─ backend/    Django 5 + DRF API, admin panel, tests, Dockerfile
└─ docker-compose.yml   (backend + Postgres for local Docker use)
```
