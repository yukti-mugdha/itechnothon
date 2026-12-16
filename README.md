# I-TECHNOTHON207 — The Vice City

Official digital brochure, interactive event guide, and backend registration & organiser console for **I-TECHNOTHON207**, the annual intercollegiate technology fest of the **Department of BSc-IT**, **SOPHIA COLLEGE FOR WOMEN (Empowered Autonomous)**.

## Tech Stack

- **Framework**: Next.js 16 (App Router, TypeScript)
- **Styling**: Tailwind CSS v4 + custom Vice City neon twilight theme
- **Database**: SQLite via Node.js 24 built-in `node:sqlite` (`DatabaseSync`, WAL mode, parameterized queries)
- **Validation & Security**: Zod schema validation, `scrypt` password hashing, HMAC-SHA256 `HttpOnly` / `SameSite=Strict` admin session cookies, sliding-window rate limiting, honeypot & fill-time anti-spam protection, CSV formula-injection neutralization, and strict security headers
- **Audio & Visuals**: Original SVG coastal skyline & perspective grid, Canvas starfield/traffic streaks (`prefers-reduced-motion` aware), and procedural Web Audio API ambient synthwave pad (muted by default)

## Prerequisites

- **Node.js 24+** (uses built-in `node:sqlite`)
- **npm 10+**

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```
   Example `.env` variables:
   - `DATABASE_PATH=./data/itechnothon.db`
   - `ADMIN_USERNAME=admin`
   - `ADMIN_PASSWORD=<strong-password-min-8-chars>`
   - `ADMIN_SESSION_SECRET=<64-char-hex-secret>`
   - `IP_HASH_SALT=<random-string>`

   Generate a strong session secret with:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

3. **Seed the database & create the Admin account**
   ```bash
   npm run seed -- --admin-user admin --admin-pass YourStrongPassword
   ```
   *(If `ADMIN_USERNAME` and `ADMIN_PASSWORD` are set in `.env`, starting the server also seeds the database automatically on first request.)*

4. **Add the Sophia College Logo (when ready)**
   - Either place the official logo file at `public/assets/college-logo.png` (`.jpg` / `.webp` / `.svg` also supported), **or**
   - Sign in to `/admin` → **Registration Switch & Logo** tab and upload the PNG/JPG/WebP file directly.
   - The logo renders inside `object-contain` containers to preserve its exact proportions without distortion or redrawing.

5. **Run in development**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` for the public fest website and `http://localhost:3000/admin` for the Organiser Admin Console.

## Key Features & Defaults

- **Online Registration Gate**: Disabled (`registration_open = false`) by default until an administrator enables it in `/admin`. Always displays the official notice: *"Registration is allowed on the spot too. Registration will close at 12PM."*
- **Dynamic Event Registration**: Enforces event-specific team size limits (solo, exact duos/trios, or flexible teams), requires `Team Name` for team entries, and requires `CC-code` for `INNOVATE X`. Prevents duplicate active registrations per event by email or phone.
- **Editable Event Content & Timings**: Authorised admins can edit event titles, subtitles, types, timings, descriptions, rules, and team sizes from `/admin` without touching code.
- **CSV Export**: Authorised admins can filter, search, update status (`confirmed`, `checked_in`, `cancelled`), and export registrations as CSV.

## Production Build & Deployment

1. **Typecheck & build**
   ```bash
   npm run lint
   npm run build
   ```
2. **Start production server**
   ```bash
   npm start
   ```

### Deployment Notes

Because this project persists registrations, event edits, settings, and uploaded logos to disk (`data/itechnothon.db` and `public/uploads/`), deploy to a persistent Node.js host or container (such as **Railway**, **Render**, **Fly.io**, **DigitalOcean App Platform**, or a **VPS** with a mounted persistent volume for `./data` and `./public/uploads`) rather than a stateless serverless function environment. Set all `.env` variables in your host's environment configuration before booting.
