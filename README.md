# Coursey

A text-based course platform where instructors build and publish courses, and students read, learn and track progress. Built end to end with Next.js, with AI tools for instructors, admins and students.

**Live demo:** https://coursey-flax.vercel.app

Demo mode is on: email verification is switched off, so you can sign up with any valid email as a Student or an Instructor and log in right away. You can also continue with Google. Forgot password emails are not sent in the demo.

## Screenshots

|                            |                                    |
| -------------------------- | ---------------------------------- |
| ![Home](docs/home.png)     | ![Instructor](docs/instructor.png) |
| ![Reader](docs/reader.png) | ![Student](docs/student.png)       |

## Features

**Roles:** Student, Instructor and Admin (admin is created by seed only).

**Instructor**

- Create courses with modules, lessons and checkpoints, then submit for review
- Readiness checklist, free preview lessons, cover upload
- AI: description, learning points, course outline, lesson draft, checkpoint suggestions, cover title, pre-submit review

**Admin**

- Review queue: publish, reject with a reason, or remove a course
- AI quality score with caching, user list with ban and unban

**Student**

- Course catalog with search, filters and pagination
- Enroll, watchlist, reader with progress tracking, reviews
- AI lesson chatbot (streaming), lesson summary and lesson quiz

**Security**

- NextAuth credentials and Google login with JWT, session invalidation through a token version
- Google accounts are linked only when the Google email is verified, and admin accounts cannot use Google
- Forgot and reset password with hashed single use tokens, email verification
- Rate limiting on login, signup and write routes (Upstash Redis)
- Zod validation on every input, role and ownership checks on every API route
- Sanitized markdown, image upload checks, security headers with a CSP

## Tech Stack

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, PostgreSQL (Neon), Prisma, NextAuth, Zod, Cloudinary, Upstash Redis, Resend, Groq (AI), Vercel.

## Run Locally

1. Clone the repo and install packages: `npm install`
2. Create `.env` and `.env.local` with the variables below
3. Push the schema: `npx prisma db push`
4. Seed the admin user: `npx prisma db seed`
5. Start the app: `npm run dev`

**Environment variables**

- `DATABASE_URL`, `DIRECT_URL` (PostgreSQL)
- `ADMIN_EMAIL`, `ADMIN_PASSWORD` (used by the seed)
- `NEXTAUTH_SECRET`, `NEXTAUTH_URL`
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- `AI_PROVIDER`, `GROQ_API_KEY`
- `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`
- `RESEND_API_KEY`, `EMAIL_FROM`
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` (Google login)
- `SKIP_EMAIL_VERIFY` (set to `true` for demo mode)

## Author

Hammad Gul, Full Stack Developer.
[Portfolio](https://hammadgul-dev.github.io/portfolio/) | [LinkedIn](https://linkedin.com/in/hammadgul-dev) | [GitHub](https://github.com/hammadgul-dev)
