# Muhammad Soman — MERN Portfolio

A full-stack portfolio for a website & mobile app developer, styled after a clean editorial UI/UX portfolio reference. Built on the **MERN** stack with **Flutter/Dart** and **Generative AI** skills, an admin dashboard, MongoDB storage and Cloudinary image uploads.

**Live:** <https://soman-portfolio-five.vercel.app> · **Admin:** <https://soman-portfolio-five.vercel.app/admin/login>

## What's included

**Public site**
- Light editorial design: off-white canvas, oversized type, muted lavender/brown accents and sharp square edges
- Large hero portrait with animated role text and social links
- Scroll progress bar and subtle scroll-reveal transitions
- Clean **selected work grid** with category filters and project detail modals
- Skills with animated progress bars, grouped by discipline
- Services, about and contact sections; contact form saves messages to MongoDB
- Fully responsive across desktop, tablet and mobile

**Admin dashboard** (`/admin/login`)
- JWT-protected login
- Create / edit / delete projects and skills
- Edit profile and contact details
- Read and delete contact messages
- Upload project images directly to **Cloudinary** (or paste any image URL)

## Quick start

```bash
# 1. Install everything (root, server and client)
npm run install:all

# 2. Create your .env file
copy .env.example .env
#    (mac/linux: cp .env.example .env)

# 3. Fill in the values you want (see below), then:
npm run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:5000/api
- Admin: http://localhost:5173/admin/login

> **No MongoDB yet?** Leave `MONGO_URI=` empty. The app automatically runs in **demo mode** using in-memory seeded data, so you can explore the whole UI immediately. Changes reset when the server restarts.

## Connecting MongoDB Compass / Atlas

1. Copy `.env.example` to `.env`.
2. Set `MONGO_URI` to your connection string:
   - Local Compass: `mongodb://127.0.0.1:27017/soman-portfolio`
   - MongoDB Atlas: `mongodb+srv://USER:PASSWORD@cluster.mongodb.net/soman-portfolio`
3. Restart `npm run dev`, then run `npm run seed` to load the starter projects and skills into your database.

Check `GET http://localhost:5000/api/health` — it reports `mode: mongodb` when connected.

## Cloudinary setup

1. Sign in to Cloudinary → Dashboard → **API Keys**.
2. Add `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` to `.env`.
3. Restart the server. The **Upload to Cloudinary** button in the admin project form will now work.
4. If Cloudinary isn't configured, you can still paste any image URL into the form.

## Admin credentials

Admin credentials and the JWT secret were generated for you and saved in `.env`.
Log in at `/admin/login` with **admin@muhammadsoman.dev** and the `ADMIN_PASSWORD` value in `.env`.

Your MongoDB and Cloudinary keys are also saved in `.env`. Keep that file private and out of version control.

Defaults if `.env` is missing: `admin@soman.dev` / `change-this-password` — **change these before deploying**.

## Deploy to Vercel

The repo is ready for Vercel: `vercel.json` builds the React app to `client/dist`, and `api/[...path].js` serves the Express API as a serverless function. The `/api/:path*` rewrite is required because plain Vercel Functions match catch-all files only one path segment deep; it forwards nested routes such as `/api/auth/login` and `/api/projects/:id` to the handler.

### 1. Use a cloud database (required)

`mongodb://localhost:27017` only works on your computer — Vercel cannot reach it. Create a free **MongoDB Atlas** cluster:

1. Sign in at <https://cloud.mongodb.com> → **Create** a free M0 cluster.
2. **Database Access** → add a user with a password.
3. **Network Access** → add IP `0.0.0.0/0` (allow from anywhere).
4. **Connect → Drivers** → copy the `mongodb+srv://...` string and add a database name, e.g. `.../soman-portfolio?retryWrites=true&w=majority`.

Seed it from your computer after setting the Atlas URI in `.env`:

```bash
npm run seed
```

### 2. Environment variables in Vercel

In **Vercel → Project → Settings → Environment Variables**, add:

| Key | Value |
| --- | --- |
| `MONGO_URI` | Your Atlas connection string |
| `ADMIN_EMAIL` | `admin@muhammadsoman.dev` |
| `ADMIN_PASSWORD` | The password from your local `.env` |
| `JWT_SECRET` | The long random secret from your local `.env` |
| `CLOUDINARY_CLOUD_NAME` | `dqijylcn3` |
| `CLOUDINARY_API_KEY` | Your Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Your Cloudinary API secret |
| `CLIENT_URL` | `https://your-project.vercel.app` |

Do **not** commit `.env` — it is ignored by Git.

### 3. Deploy

1. Push this folder to <https://github.com/soman-mehmood80/Portfolio>.
2. In Vercel: **Add New → Project → Import** the repo.
3. Framework preset: **Other**. Leave the root directory as the repo root.
4. Add the environment variables above, then **Deploy**.

Every `git push` to `main` redeploys automatically. The portfolio is served at `/` and the admin dashboard at `/admin/login`.

> Vercel limits serverless request bodies to about 4.5 MB, so keep uploaded images under that size.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Run server + client together with hot reload |
| `npm run build` | Build the React app into `client/dist` |
| `npm start` | Run the production server (also serves `client/dist`) |
| `npm run seed` | Seed MongoDB with starter content |
| `npm run install:all` | Install dependencies in all three packages |

## Project structure

```
├── .env.example          # All configuration keys
├── package.json          # Root scripts (concurrently)
├── server/
│   ├── src/
│   │   ├── config/       # env, MongoDB, Cloudinary
│   │   ├── data/seed.js  # Starter content
│   │   ├── middleware/   # JWT auth + error handling
│   │   ├── models/       # Mongoose schemas
│   │   ├── routes/api.js # All REST endpoints
│   │   └── utils/store.js# DB / in-memory adapter
│   └── scripts/seed.js
└── client/
    └── src/
        ├── components/   # Navbar, Footer, ProjectGrid, SectionHeading, etc.
        ├── context/      # Auth state
        ├── pages/        # Portfolio, AdminLogin, AdminDashboard
        ├── api.js
        └── index.css     # Full theme + animations
```

## API overview

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/api/health` | public | Server / data mode status |
| GET | `/api/profile` | public | Profile content |
| GET | `/api/projects` | public | All projects |
| GET | `/api/skills` | public | All skills |
| POST | `/api/messages` | public | Send a contact message |
| POST | `/api/auth/login` | public | Get JWT token |
| PUT | `/api/profile` | admin | Update profile |
| POST | `/api/projects` | admin | Create a project |
| PUT/DELETE | `/api/projects/:id` | admin | Update / delete a project |
| POST | `/api/skills` | admin | Create a skill |
| PUT/DELETE | `/api/skills/:id` | admin | Update / delete a skill |
| GET/DELETE | `/api/messages` | admin | Read / delete messages |
| POST | `/api/upload` | admin | Upload image to Cloudinary |

## Customising

Edit profile text, social links and stats from **Admin → Profile**. Projects and skills can be edited from their dashboard tabs. The starter data lives in `server/src/data/seed.js`.

---

Built with React, Vite, Framer Motion, Lenis, Express, Mongoose and Cloudinary.
