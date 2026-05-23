# SmartQuiz AI for Teachers

SmartQuiz AI is a full-stack EdTech SaaS project for converting worksheet sharing into a smooth mobile quiz experience. Teachers sign in with Google, upload PDFs/images, add Google Drive or external links, create MCQs, generate public quiz links, track submissions, and let students download PDF reports.

## Tech Stack for smartquiz

- Frontend: React, Vite, Tailwind CSS, Framer Motion, React Router, Axios, Lucide, React Hot Toast
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, Firebase Admin SDK, Multer, PDFKit, link validation

## Run Locally

Backend:

```bash
cd backend
npm install
cp .env.example .env
npm start
```

Frontend:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## Deployment

Frontend on Vercel:

- Root directory: `frontend`
- Build command: `npm run build`
- Output directory: `dist`
- Env: `VITE_API_URL=https://your-render-api.onrender.com/api`

Backend on Render:

- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Env: `MONGO_URI`, `JWT_SECRET`, `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`, `CLIENT_URL`, `PUBLIC_API_URL`
- For multiple frontend origins, set `CLIENT_URL` as a comma-separated list.

Vercel SPA routing is handled by [frontend/vercel.json](/Users/baratharjun/Desktop/teacher/frontend/vercel.json), so public quiz URLs like `/quiz/abc123` work after refresh.

Firebase setup:

- Enable Google provider in Firebase Authentication.
- Add local and deployed frontend domains to Firebase Authorized domains, for example `localhost` and your Vercel domain.
- Put Firebase web config values in [frontend/.env.example](/Users/baratharjun/Desktop/teacher/frontend/.env.example).
- Create a Firebase service account and put Admin SDK values in [backend/.env.example](/Users/baratharjun/Desktop/teacher/backend/.env.example). Keep `FIREBASE_PRIVATE_KEY` quoted and preserve `\n` line breaks.

## Important API Routes

- `POST /api/auth/google`
- `GET /api/auth/me`
- `GET /api/dashboard`
- `POST /api/quizzes`
- `GET /api/quizzes`
- `GET /api/quizzes/public/:shareLink`
- `DELETE /api/quizzes/:id`
- `POST /api/documents/validate`
- `POST /api/submissions/:quizId`
- `GET /api/submissions/:quizId`
- `GET /api/submissions/result/:id/report`

## Document Handling

The backend validates external URLs, converts Google Drive share links into preview/download URLs, stores uploaded worksheet files, and returns document status metadata. The frontend document viewer avoids blank screens with loading states, retry, open-in-new-tab, and download recovery actions.
