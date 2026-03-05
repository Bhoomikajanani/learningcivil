# Deployment Guide (Production)

This project is deployed as:

- Frontend (`client`) on Vercel
- Backend (`server`) on Render or Railway
- Database on MongoDB Atlas

## 1. MongoDB Atlas Setup

1. Create a cluster on MongoDB Atlas.
2. Create a database user (username + password).
3. In `Network Access`, allow:
   - your current IP for testing
   - `0.0.0.0/0` for cloud hosting (or restrict to platform IPs if available)
4. Get your connection string:
   - `mongodb+srv://<user>:<password>@<cluster>/<dbName>?retryWrites=true&w=majority`
5. Use this as `MONGO_URI` in backend environment variables.

## 2. Deploy Backend on Render

1. Push repo to GitHub.
2. In Render: `New +` -> `Web Service` -> connect repo.
3. Configure:
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Add environment variables:
   - `NODE_ENV=production`
   - `PORT=5000`
   - `MONGO_URI=...`
   - `ACCESS_TOKEN_SECRET=...`
   - `ACCESS_TOKEN_EXPIRES_IN=15m`
   - `REFRESH_TOKEN_SECRET=...`
   - `REFRESH_TOKEN_EXPIRES_IN=7d`
   - `JWT_SECRET=...` (fallback only)
   - `FRONTEND_URL=https://<your-vercel-domain>,https://<your-project>-*.vercel.app`
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
   - `CONTACT_RECEIVER`
5. Deploy and copy API URL:
   - `https://<render-service>.onrender.com/api`

## 3. Deploy Backend on Railway (Alternative)

1. Create project in Railway and connect GitHub repo.
2. Set root/service path to `server`.
3. Add same env vars as Render.
4. Deploy and copy generated public URL.

## 4. Deploy Frontend on Vercel

1. In Vercel, import the GitHub repository.
2. Set project root to `client`.
3. Add environment variables:
   - `NEXT_PUBLIC_API_URL=https://<backend-domain>/api`
   - `NEXT_PUBLIC_SITE_URL=https://<your-frontend-domain>`
4. Build command: `npm run build`
5. Output Directory: leave empty/default for Next.js (do **not** set `public`).
6. Deploy.

## 5. Cross-Origin/Cookies Checklist

Because frontend and backend run on different domains:

- Ensure backend `FRONTEND_URL` includes all allowed frontend domains (comma-separated), including your production domain and preview wildcard.
- Keep `credentials: true` in client requests.
- For production cookies, backend uses:
  - `secure: true`
  - `sameSite: 'none'`

## 6. Post-Deploy Validation

1. Open frontend homepage.
2. Signup/login flow works.
3. Course enrollment works.
4. Dashboard loads protected data.
5. Admin panel CRUD works with admin account.
6. Contact form sends and persists messages.
7. Confirm backend `/api/health` is healthy.

## 7. CI/CD Recommendation

- Use GitHub main branch for production.
- Add preview deployments on PRs in Vercel.
- Add automated tests and checks in CI:
  - backend integration tests (`npm run test --workspace server`)
  - frontend build
  - backend build
