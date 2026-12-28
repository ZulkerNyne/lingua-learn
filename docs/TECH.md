# LinguaLearn - Technical Documentation

## Setup Guide

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start PostgreSQL:**
   - Option A: Local PostgreSQL (`brew install postgresql` / Docker)
   - Option B: Use Neon (free hosted): https://neon.tech
   - Option C: Use `npx prisma dev` (Prisma local server)

3. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your DATABASE_URL and secrets
   ```

4. **Generate Prisma client:**
   ```bash
   npx prisma generate
   ```

5. **Run migrations:**
   ```bash
   npx prisma migrate dev --name init
   ```

6. **Seed the database:**
   ```bash
   npx tsx prisma/seed.ts
   ```

7. **Start dev server:**
   ```bash
   npm run dev
   ```

### Production Deployment (Vercel)

1. Push code to GitHub
2. Connect repo to Vercel
3. Add environment variables in Vercel dashboard
4. Set `DATABASE_URL` to your production PostgreSQL (Neon recommended)
5. Deploy

### Stripe Setup

1. Create Stripe account at https://stripe.com
2. Get test keys from Dashboard > Developers > API keys
3. Set up webhook endpoint:
   - URL: `https://your-domain.com/api/webhooks/stripe`
   - Events: `checkout.session.completed`
4. Copy webhook signing secret to `STRIPE_WEBHOOK_SECRET`

## API Documentation

### Authentication

All protected endpoints require the `token` cookie set by login/register.

#### Register
```
POST /api/auth/register
Body: { email, name, password }
Response: { user: { id, email, name, role } }
Sets: token cookie
```

#### Login
```
POST /api/auth/login
Body: { email, password }
Response: { user: { id, email, name, role } }
Sets: token cookie
```

### Exam Lifecycle

1. **List exams:** `GET /api/exams` returns exams for enrolled courses
2. **View exam:** `GET /api/exams/:id` returns exam with questions (only after scheduled time)
3. **Start attempt:** `POST /api/exams/:id/start` creates ExamAttempt record
4. **During exam:** `POST /api/exams/:id/tab-switch` on each visibility change
5. **Submit:** `POST /api/exams/:id/submit` with `{ answers: { questionId: answer }, tabSwitchCount }`
6. **Result:** Response includes score, correct count, and flag status

### Database Migrations

```bash
# Create new migration
npx prisma migrate dev --name description

# Reset database (destructive)
npx prisma migrate reset

# View database in browser
npx prisma studio
```

## Testing

```bash
# Type checking
npx tsc --noEmit

# Build verification
npm run build

# Lint
npm run lint
```

## Environment Variables Reference

| Variable               | Required | Description                          |
|------------------------|----------|--------------------------------------|
| DATABASE_URL           | Yes      | PostgreSQL connection string         |
| JWT_SECRET             | Yes      | Secret for signing JWT tokens        |
| NEXTAUTH_URL           | Yes      | Base URL of the application          |
| NEXTAUTH_SECRET        | Yes      | Fallback secret                      |
| STRIPE_SECRET_KEY      | Yes      | Stripe secret API key                |
| STRIPE_PUBLISHABLE_KEY | Yes      | Stripe publishable key (for client)  |
| STRIPE_WEBHOOK_SECRET  | Yes      | Stripe webhook signing secret        |
