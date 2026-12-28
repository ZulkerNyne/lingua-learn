# LinguaLearn - Design Document

## Overview

LinguaLearn is a web-based language learning platform inspired by Zad Academy's structure. It provides structured semester-based courses with video lectures, downloadable resources, proctored exams, and payment integration.

## Architecture

### System Architecture

```
Client (Browser)
    ↓
Next.js App Router (Server Components + Client Components)
    ↓
API Routes (Route Handlers)
    ↓
Prisma ORM 7 → PostgreSQL
    ↓
Stripe API (Payments)
```

### Authentication Flow

1. User registers/logs in via `/api/auth/register` or `/api/auth/login`
2. Server creates JWT token (7-day expiry) using `jose`
3. Token stored in httpOnly, secure cookie
4. Middleware (`middleware.ts`) validates JWT on every request
5. `getCurrentUser()` extracts user from cookie for server components

### Database Schema

**Core Entities:**
- `User` - Students, instructors, admins
- `Course` - Semester-based courses with metadata
- `Lecture` - Ordered video/audio lectures per course
- `Resource` - Downloadable files (PDF, etc.) per course
- `Enrollment` - Many-to-many user-course relationship
- `Exam` - Scheduled exams with duration and passing score
- `Question` - MCQ, True/False, Short Answer questions
- `ExamAttempt` - Student's exam session with anti-cheat data
- `Answer` - Individual question responses
- `Payment` - Stripe payment records

### Anti-Cheat Architecture

**Client-side (detection + deterrence):**
- `visibilitychange` event → reports to server
- Fullscreen API request on exam start
- `keydown` listener blocks PrintScreen, DevTools, copy shortcuts
- `contextmenu` event prevention
- `copy` clipboard event prevention
- `blur` window event detection
- `beforeunload` navigation warning
- CSS `user-select: none`

**Server-side (tracking + enforcement):**
- `POST /api/exams/:id/tab-switch` increments counter per attempt
- 5+ tab switches → auto-flag attempt status to `FLAGGED`
- `tabSwitchCount` and `flagged` fields stored on `ExamAttempt`
- Admin dashboard shows flagged attempts with switch counts

### Payment Flow (Stripe)

1. Student clicks "Enroll & Pay" on course page
2. Frontend calls `POST /api/payments/checkout` with `courseId`
3. Server creates Stripe Checkout Session with course price
4. User redirected to Stripe hosted checkout
5. On success: Stripe fires `checkout.session.completed` webhook
6. Webhook handler enrolls student and updates payment status

## Design Decisions

### Why JWT over Session-based Auth
- Stateless authentication works well with serverless (Vercel)
- No session store needed
- Edge middleware can verify without database query
- 7-day expiry balances security with UX

### Why Prisma 7 with Driver Adapters
- Next.js 16 ships with Prisma 7 by default
- Driver adapters (`@prisma/adapter-pg`) give direct database access
- Type-safe queries with full TypeScript support

### Why Not NextAuth
- Custom JWT flow gives more control over the auth cookie
- Simpler for a credential-based auth system
- No OAuth complexity needed for this use case

### Why Route Groups `(authenticated)`
- Clean separation of public vs protected routes
- Single layout handles auth check and navigation
- Middleware provides first-pass protection; layout provides user data

## Styling

- Tailwind CSS 4 with inline theme configuration
- Color scheme inspired by Zad Academy (gold/amber primary, dark navy secondary)
- Responsive design with mobile navigation hamburger menu
- Card-based layouts with subtle shadows and borders

## Security Considerations

- Passwords hashed with bcrypt (12 rounds)
- JWT tokens in httpOnly cookies (not localStorage)
- CSRF protection via SameSite cookie attribute
- Input validation on all API endpoints
- Admin routes protected by role check
- Stripe webhook signature verification
- No sensitive data in URL parameters
