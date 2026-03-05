# Nova Path - Full-Stack Learning Platform

Production-ready full-stack website inspired by modern cohort-based learning platforms (similar UX direction to Novatr), built with:

- Frontend: Next.js (React) + Tailwind CSS + Framer Motion
- Backend: Node.js + Express + MongoDB
- Auth: JWT with rotating refresh tokens (HTTP-only secure cookies)
- Admin: Course, user, and blog management

## 1. Project Structure

```text
website/
+-- client/
�   +-- public/
�   �   +-- icons/
�   +-- src/
�   �   +-- app/
�   �   �   +-- about/
�   �   �   +-- admin/
�   �   �   +-- blog/
�   �   �   �   +-- [slug]/
�   �   �   +-- contact/
�   �   �   +-- courses/
�   �   �   �   +-- [slug]/
�   �   �   +-- dashboard/
�   �   �   +-- login/
�   �   �   +-- programs/
�   �   �   �   +-- [slug]/
�   �   �   +-- signup/
�   �   �   +-- layout.tsx
�   �   �   +-- page.tsx
�   �   �   +-- sitemap.ts
�   �   �   +-- robots.ts
�   �   �   +-- manifest.ts
�   �   +-- components/
�   �   �   +-- admin/
�   �   �   +-- blog/
�   �   �   +-- contact/
�   �   �   +-- course/
�   �   �   +-- dashboard/
�   �   �   +-- layout/
�   �   �   +-- sections/
�   �   �   +-- shared/
�   �   +-- data/
�   �   +-- hooks/
�   �   +-- lib/
�   �   +-- providers/
�   +-- .env.example
�   +-- package.json
+-- server/
�   +-- src/
�   �   +-- config/
�   �   +-- controllers/
�   �   +-- middleware/
�   �   +-- models/
�   �   +-- routes/
�   �   +-- seed/
�   �   +-- utils/
�   �   +-- validators/
�   �   +-- app.js
�   �   +-- server.js
�   +-- .env.example
�   +-- package.json
+-- docs/
�   +-- DEPLOYMENT.md
�   +-- DOMAIN_AND_SEO.md
+-- package.json
+-- README.md
```

## 2. Features Implemented

### Landing Page
- Animated hero
- Navbar with dropdown + mobile hamburger menu
- Featured programs
- Student success stories
- Testimonials carousel
- Hiring company logos
- CTA blocks

### Courses + Program Detail
- Course listing and category filtering
- Course detail page (curriculum, instructor, pricing, enroll)
- Dedicated program detail route (`/programs/[slug]`)

### Authentication + Dashboard
- Signup/login/logout
- Access-token + refresh-token rotation (`/auth/refresh`)
- Automatic silent session refresh in the frontend API client
- Student dashboard with:
  - profile update
  - enrolled courses
  - progress tracking
  - certificate section

### Blog
- Blog listing with category filters
- Blog detail route with SEO-friendly slug

### About + Contact
- Company story and mission
- Team section
- Contact form API integration + map embed

### Admin Panel
- Manage courses (create/edit/delete)
- Manage users (role update/delete)
- Manage blog posts (create/edit/delete)

### SEO + Performance + Security
- Metadata + Open Graph
- Dynamic sitemap + robots
- Structured data (JSON-LD)
- Next.js image optimization + route-based code splitting
- Input validation (strict Zod schemas), JWT auth guards, Helmet, CORS, rate limiting, Mongo sanitization
- Admin hardening guardrails:
  - strict ObjectId validation
  - prevent self-delete/self-admin-demotion
  - prevent deleting/demoting the last admin

### Testing + CI
- Backend integration tests with Vitest + Supertest + mongodb-memory-server
- GitHub Actions CI pipeline:
  - install dependencies
  - run backend tests
  - build frontend
  - build backend

## 3. Local Setup

## Prerequisites
- Node.js 20+
- npm 10+
- MongoDB local instance or MongoDB Atlas

## Install

```bash
npm install
```

## Configure environment files

Create `server/.env` from `server/.env.example` and set real values.

Create `client/.env.local` from `client/.env.example`.

## Seed sample data (optional)

```bash
npm run seed --workspace server
```

Default seeded users:
- Admin: `admin@example.com` / `Admin1234`
- Student: `jane@example.com` / `Student1234`

## Run development servers

```bash
npm run dev
```

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`

Note: `npm run dev --workspace server` now auto-frees the configured backend port before starting nodemon, so stale Node listeners on that port are cleaned up automatically.

## Production builds

```bash
npm run build --workspace client
npm run build --workspace server
```

## Hardening checks

```bash
npm run test --workspace server
npm run verify
```

## 4. API Overview

Base URL: `http://localhost:5000/api`

- Auth
  - `POST /auth/signup`
  - `POST /auth/login`
  - `POST /auth/refresh`
  - `POST /auth/logout`
  - `GET /auth/me`
  - `PATCH /auth/me`
- Courses
  - `GET /courses`
  - `GET /courses/slug/:slug`
  - `POST /courses` (admin)
  - `PATCH /courses/id/:id` (admin)
  - `DELETE /courses/id/:id` (admin)
- Blogs
  - `GET /blogs`
  - `GET /blogs/slug/:slug`
  - `POST /blogs` (admin)
  - `PATCH /blogs/id/:id` (admin)
  - `DELETE /blogs/id/:id` (admin)
- Enrollments
  - `GET /enrollments/me`
  - `GET /enrollments/certificates/me`
  - `POST /enrollments/:courseId`
  - `PATCH /enrollments/:id/progress`
- Dashboard
  - `GET /dashboard/me`
- Users (admin)
  - `GET /users`
  - `PATCH /users/:id/role`
  - `DELETE /users/:id`
- Contact
  - `POST /contact`
  - `GET /contact` (admin)

## 5. Deployment + Domain + SEO Guides

Use the full guides:

- `docs/DEPLOYMENT.md`
- `docs/DOMAIN_AND_SEO.md`

They include:
- Vercel frontend deployment
- Render or Railway backend deployment
- MongoDB Atlas setup
- DNS/domain connection
- Google Search Console indexing
