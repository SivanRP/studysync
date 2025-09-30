# StudySync

AI-powered collaborative study tracker: groups, tasks, timers, chat, analytics, and billing.

## 1-minute boot

```bash
# clone and enter
# git clone <repo-url>
cd StudySync

# copy env and start Postgres
cp .env.example .env

docker compose up -d

# install deps and init DB
npm i
npx prisma migrate dev
npm run seed

# run dev
npm run dev
```

## Run without Docker
- Install PostgreSQL locally and set `DATABASE_URL` in `.env`
- Then: `npm i && npx prisma migrate dev && npm run seed && npm run dev`

## Env vars
- GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET
- NEXTAUTH_URL, NEXTAUTH_SECRET
- DATABASE_URL
- STRIPE_SECRET_KEY, NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY, STRIPE_WEBHOOK_SECRET

## Scripts
- `npm run dev|build|start`
- `npm run db:generate|db:push|db:migrate|db:studio`
- `npm run seed`
- `npm run lint|format|typecheck`
- `npm run test` (Vitest) / `npm run test:e2e` (Playwright)

## Architecture
```mermaid
flowchart TD
  Browser --> Next(App Router)
  Next --> Prisma
  Next --> SocketIO
  Next --> Stripe
  Prisma --> Postgres
```

## ERD
```mermaid
erDiagram
  User ||--o{ Membership : has
  Group ||--o{ Membership : has
  Group ||--o{ Task : has
  User ||--o{ Task : assigned
  User ||--o{ StudyLog : has
  Group ||--o{ StudyLog : has
  Group ||--o{ Message : has
  User ||--o{ Message : has
  User ||--|| Subscription : has
```

## API examples
```bash
# Health
curl http://localhost:3000/api/health

# List tasks
curl -b cookie.txt -c cookie.txt \
  "http://localhost:3000/api/tasks?groupId=seed-group"

# Create task
curl -X POST -H 'Content-Type: application/json' \
  -b cookie.txt -c cookie.txt \
  -d '{"groupId":"seed-group","title":"New Task"}' \
  http://localhost:3000/api/tasks
```

## Security
- NextAuth (Google), secure cookies, middleware-protected routes
- Zod validation on server routes
- Stripe webhook with basic idempotency guard

## Notes
- Socket.IO mounted at `/api/socket` (rooms by `groupId`)
- Billing page is feature-flagged by Stripe envs

## Roadmap
- Replace AI summary stub with real inference
- Advanced analytics (streaks) and RBAC enforcement in services
