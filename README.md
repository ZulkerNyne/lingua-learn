# LinguaLearn - Language Learning Platform

A production-ready language learning platform built with Next.js 16, featuring structured courses, proctored exams with anti-cheat measures, Stripe payments, and an admin dashboard.

## Features

- **Authentication**: JWT-based login/registration with secure httpOnly cookies
- **Course Management**: Semester-based courses with lectures and downloadable resources
- **Exam System**: Timed exams (MCQ, True/False, Short Answer) with anti-cheat:
  - Tab-switch detection (auto-submit after 5 switches)
  - Fullscreen enforcement
  - Right-click, copy/paste, screenshot key blocking
  - Window blur detection
  - Server-side tab-switch tracking and flagging
- **Calendar**: Visual exam schedule calendar
- **Stripe Payments**: Checkout sessions for paid courses with webhook handling
- **Admin Dashboard**: Create courses/exams, view student attempts, monitor flagged submissions
- **Profile Management**: User profile with nationality, language, phone

## Tech Stack

- **Framework**: Next.js 16 (App Router, TypeScript)
- **Database**: PostgreSQL with Prisma ORM 7
- **Auth**: JWT (jose) with httpOnly cookies
- **Payments**: Stripe Checkout
- **Styling**: Tailwind CSS 4
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL database (local or hosted like Neon)
- Stripe account (for payments)

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/lingua-learn.git
cd lingua-learn
npm install
```

### Environment Variables

Copy `.env` and fill in your values:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/lingua_learn"
JWT_SECRET="your-random-secret-here"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-random-secret-here"
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

### Database Setup

```bash
npx prisma generate
npx prisma migrate dev --name init
npx tsx prisma/seed.ts
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Test Accounts (after seeding)

| Role    | Email                      | Password       |
|---------|----------------------------|----------------|
| Admin   | admin@linguallearn.com     | admin123456    |
| Student | student@example.com        | student123456  |

## Project Structure

```
src/
├── app/
│   ├── (authenticated)/     # Protected routes
│   │   ├── admin/           # Admin panel
│   │   ├── calendar/        # Exam schedule calendar
│   │   ├── courses/         # Course listing and details
│   │   ├── dashboard/       # Student dashboard
│   │   ├── exams/           # Exam taking with anti-cheat
│   │   └── profile/         # User profile
│   ├── api/                 # REST API routes
│   ├── login/
│   ├── register/
│   └── page.tsx             # Landing page
├── components/
├── lib/
│   ├── auth.ts              # JWT auth utilities
│   ├── db.ts                # Prisma client
│   ├── stripe.ts            # Stripe instance
│   └── utils.ts
└── middleware.ts             # Route protection
```

## Anti-Cheat System

1. **Visibility API** - Detects tab switches
2. **Fullscreen Mode** - Requests fullscreen on exam start
3. **Keyboard Blocking** - Prevents PrintScreen, DevTools, copy
4. **Context Menu** - Right-click disabled
5. **Clipboard** - Copy events blocked
6. **Window Blur** - Detects focus loss
7. **Navigation Warning** - beforeunload prevents accidental exit
8. **Server Tracking** - 5+ tab switches triggers auto-flag
9. **User Selection** - Text selection disabled

## API Reference

### Auth
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Current user
- `PATCH /api/auth/me` - Update profile

### Courses
- `GET /api/courses` - List courses
- `GET /api/courses/:id` - Course details
- `POST /api/courses` - Create (admin)
- `POST /api/courses/:id/enroll` - Enroll

### Exams
- `GET /api/exams` - User's exams
- `GET /api/exams/:id` - Exam + questions
- `POST /api/exams/:id/start` - Start attempt
- `POST /api/exams/:id/submit` - Submit answers
- `POST /api/exams/:id/tab-switch` - Report tab switch

### Payments
- `POST /api/payments/checkout` - Create Stripe checkout

### Admin
- `GET /api/admin/stats` - Dashboard stats
- `POST /api/admin/exams` - Create exam
- `GET /api/admin/exams` - List exams

## Deployment (Vercel)

1. Push to GitHub
2. Import in Vercel
3. Set environment variables
4. Deploy

Set Stripe webhook to `https://your-domain.com/api/webhooks/stripe`

## License

MIT
