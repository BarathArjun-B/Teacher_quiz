# SmartQuiz AI Backend

Express + MongoDB API for Google teacher authentication, quiz sharing, student submissions, document validation, Google Drive preview conversion, uploads, and PDF reports.

## Setup

```bash
cd backend
npm install
cp .env.example .env
npm start
```

## API

- `POST /api/auth/google`
- `GET /api/auth/me`
- `GET /api/dashboard`
- `POST /api/quizzes` protected multipart quiz creation
- `GET /api/quizzes` protected teacher quizzes
- `GET /api/quizzes/public/:shareLink`
- `GET /api/quizzes/analytics/summary`
- `POST /api/documents/validate`
- `POST /api/submissions/:quizId`
- `GET /api/submissions/:quizId` protected quiz submissions
- `GET /api/submissions/result/:id`
- `GET /api/submissions/result/:id/report`

Uploads are served from `/uploads`.
