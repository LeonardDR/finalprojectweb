# Nest.js Backend API

This is the Nest.js backend service for your portfolio application.

## Installation & Setup

1. Install Nest.js CLI (if not already installed):
```bash
npm install -g @nestjs/cli
```

2. Create a new Nest.js project in the backend/nestjs directory:
```bash
nest new portfolio-api
cd portfolio-api
```

3. Install dependencies:
```bash
npm install
```

4. Install database packages:
```bash
npm install @supabase/supabase-js
npm install class-validator class-transformer
npm install dotenv
```

## Project Structure

```
src/
├── app.controller.ts
├── app.module.ts
├── app.service.ts
├── profiles/
│   ├── profiles.controller.ts
│   ├── profiles.service.ts
│   └── profiles.module.ts
├── guestbook/
│   ├── guestbook.controller.ts
│   ├── guestbook.service.ts
│   └── guestbook.module.ts
└── main.ts
```

## Running the Application

Development mode:
```bash
npm run start:dev
```

Production build:
```bash
npm run build
npm run start:prod
```

## Environment Variables

Create a `.env` file in the backend/nestjs directory:

```
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
PORT=3001
```

## API Endpoints

### Profiles
- `GET /profiles` - Get all profiles
- `GET /profiles/:id` - Get a specific profile
- `PUT /profiles/:id` - Update a profile

### Guestbook
- `GET /guestbook?profileId=xxx` - Get guestbook entries for a profile
- `POST /guestbook` - Add a new guestbook entry

## Notes

This Nest.js backend is optional and can be used for:
- Advanced business logic
- Real-time features (WebSockets)
- Additional data processing
- Scheduled tasks
- Admin functionalities

For basic CRUD operations, the Next.js API routes are sufficient.
