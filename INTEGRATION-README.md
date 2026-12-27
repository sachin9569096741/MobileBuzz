# MobileBuzz Integrated Frontend

This project combines the existing MobileBuzz website with the API-backed CRM.

## Frontend routes
- `/` — MobileBuzz public website
- `/admin` — CRM workspace (FastAPI-backed)

## Backend
The frontend calls `https://mobilebuzz-crm.onrender.com` by default.
Override with `VITE_API_URL` in Vercel project environment variables.

## Important deployment checks
1. In Render, set `CORS_ORIGINS` to `https://mobilebuzz-eight.vercel.app` (and any custom domain).
2. Confirm the Render backend has the correct Neon `DATABASE_URL`.
3. Confirm an admin user exists and change any default seeded password before production.
4. Deploy this frontend folder to the existing Vercel project, with Vite build and `dist` output.
5. Verify `/api/health`, `/api/complaints/public`, CRM login, and the complaints list.

The website complaint form now posts to the FastAPI public complaint endpoint. CRM complaint records are loaded from the authenticated `/api/complaints` endpoint and status/priority changes are saved through PATCH.
