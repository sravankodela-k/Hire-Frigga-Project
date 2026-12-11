# HireTrack — Recruitment & Candidate Management System

HireTrack is a MERN full-stack application for organizing a small recruitment pipeline. Recruiters can create candidate records, track candidates through hiring stages, record role and experience details, search/filter the pipeline, and view dashboard summaries.

## Features
- User registration and login with JWT authentication and bcrypt password hashing.\n- Built-in Super Admin account seeded automatically at backend startup; regular signups cannot self-assign the role.
- Create, view, edit and delete candidate records.
- Track pipeline stage: Applied, Screening, Interview, Offered, Hired, Rejected.
- Record candidate name, email, phone, applied role, experience, source and notes.
- Search candidates and filter by stage.
- Dashboard summary cards and stage distribution.
- Per-user data isolation, request validation and centralized API error handling.
- Responsive purple-and-white dashboard UI matching the TaskFlow visual theme.

## Stack
React 18 + Vite, React Router, Axios, Node.js, Express, MongoDB/Mongoose, JWT, bcryptjs, Helmet, CORS, express-validator.

## Project structure
```text
HireTrack-MERN/
├── backend/src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   └── server.js
├── frontend/src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   └── styles.css
└── README.md
```

## Prerequisites
Node.js 18.18+ (Node 20 LTS recommended), npm 9+, and MongoDB local or Atlas.

## Run locally

### Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and configure:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/hiretrack
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
```
Start:
```bash
npm run dev
```
API: `http://localhost:5000`; health check: `GET /api/health`.

### Frontend
Open a second terminal:
```bash
cd frontend
npm install
```
Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
Start:
```bash
npm run dev
```
Open `http://localhost:5173`.

## Main workflows
1. Register an account and sign in.
2. Click **Add candidate** and enter candidate details.
3. Move candidates through hiring stages using the stage selector.
4. Search by candidate name, email or role.
5. Filter by stage; edit or delete candidate records.
6. Review dashboard totals and stage counts.

## API reference
All routes are prefixed with `/api`.

| Method | Endpoint | Auth | Description |
|---|---|---:|---|
| GET | `/health` | No | Health check |
| POST | `/auth/register` | No | Register recruiter account |
| POST | `/auth/login` | No | Login |
| GET | `/auth/me` | Yes | Current user |
| GET | `/candidates` | Yes | List/search/filter candidates |
| POST | `/candidates` | Yes | Create candidate |
| GET | `/candidates/:id` | Yes | Read candidate |
| PATCH | `/candidates/:id` | Yes | Update candidate |
| DELETE | `/candidates/:id` | Yes | Delete candidate |
| GET | `/candidates/stats/summary` | Yes | Pipeline summary |

Protected routes require `Authorization: Bearer <JWT>`.

## Testing checklist
- [ ] Register and log in with valid details.
- [ ] Confirm duplicate email and invalid inputs are rejected.
- [ ] Confirm protected routes reject missing/invalid tokens.
- [ ] Create, edit, stage-update and delete a candidate.
- [ ] Confirm search and stage filter.
- [ ] Confirm one account cannot access another account's candidate records.
- [ ] Confirm dashboard metrics refresh after changes.

## Code0 AI development experience — fill in with real work
The assessment requires actual use of the Code0 VS Code extension. This project does not claim Code0 was used. During your own development, use Code0 and replace the placeholders with what you genuinely did and independently checked.

| Activity | Actual Code0 prompt/task | What I independently verified | Outcome |
|---|---|---|---|
| API implementation | [Your real prompt] | [Validation, response codes, ownership] | [Actual result] |
| React UI | [Your real prompt] | [Form state, stage updates, responsive UI] | [Actual result] |
| MongoDB | [Your real prompt] | [Schema, CRUD persistence] | [Actual result] |
| Debugging | [Your real prompt] | [Reproduced and retested issue] | [Actual result] |
| Refactoring/testing | [Your real prompt] | [Readable code and workflow tests] | [Actual result] |

Do not submit placeholders or claim activities you did not perform.

## Known limitations
- JWT is stored in localStorage for this learning project; production systems should evaluate HTTP-only secure cookies and CSRF protection.
- Email notifications, resume parsing, interview calendar integration and role-based admin permissions are not included.
- No pagination or file uploads yet.
- Configure HTTPS, secrets management, monitoring and production CORS before deployment.

## Submission checklist
- Add genuine screenshots from your running app.
- Complete the Code0 activity table honestly.
- Run and record your manual tests.
- Keep `.env` files and secrets out of Git.
- Push to a public GitHub repository and add the link to your submission email.
