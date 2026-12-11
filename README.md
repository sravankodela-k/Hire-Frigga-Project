# HIring-Frigga — Recruitment & Candidate Management System

**Project owner / README prepared for:** Sravan Kodela  
**Project type:** MERN-stack recruitment and candidate management application


Overview:  
HIring-Frigga is a web application for maintaining a recruiter's candidate pipeline. Recruiters can register or sign in, add candidate profiles, review and update candidate details, move candidates through hiring stages, search and filter records, and view a summary of the pipeline. Candidate records are associated with the signed-in user.

---

## 1. Problem Statement

Recruitment teams need a consistent way to keep candidate details and hiring progress organized. When candidate information is spread across spreadsheets, messages, or separate documents, it can be difficult to search records, understand each candidate's current stage, and get a quick view of the hiring pipeline.

HIring-Frigga addresses this by providing a centralized candidate list, structured candidate profiles, stage tracking, search and filtering, and dashboard summary metrics.

## 2. Features and Functionality

- Recruiter registration and login.
- JWT-based authentication.
- Password hashing with bcryptjs.
- Built-in Super Admin account creation during backend startup.
- Create, view, update, and delete candidate records.
- Candidate profile fields:
  - Full name
  - Email
  - Phone
  - Applied role
  - Experience in years
  - Candidate source
  - Hiring stage
  - Recruiter notes
- Candidate sources: LinkedIn, Naukri, Referral, Company Website, Other.
- Hiring stages: Applied, Screening, Interview, Offered, Hired, Rejected.
- Search candidates by name, email, or applied role.
- Filter candidates by hiring stage.
- Dashboard summary for total candidates and stage counts.
- Candidate ownership is enforced so a recruiter works with their own candidate records.
- Request validation and centralized API error handling.
- Responsive purple-and-white user interface.

## 3. Technologies Used

| Layer | Technologies |
| Frontend | React 18, Vite, React Router |
| UI / Icons | CSS, lucide-react |
| API communication | Axios |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Token (JWT), bcryptjs |
| Validation | express-validator |
| Security / middleware | Helmet, CORS, express-rate-limit |
| Development tools | npm, Nodemon |

## 4. Application Architecture

HIring-Frigga uses a client-server architecture:

1. The React frontend displays the login, registration, dashboard, and candidate management interfaces.
2. Axios sends HTTP requests to the Express backend.
3. Public authentication endpoints handle registration and login.
4. Protected endpoints validate the JWT bearer token before processing candidate requests.
5. Express controllers validate and process requests, then use Mongoose models to read and write MongoDB documents.
6. Candidate queries are scoped to the authenticated user's ID.
7. The backend returns JSON responses to the frontend.

```text
Recruiter / Browser
        |
        v
React + Vite frontend
        |
        | Axios / HTTP JSON
        v
Node.js + Express REST API
        |
        +---- Authentication middleware (JWT)
        |
        +---- Routes / Controllers / Validation
        |
        v
Mongoose
        |
        v
MongoDB
```

## 5. Project Folder Structure

```text
Hiring -  Frigga/
<<<<<<< HEAD

=======
>>>>>>> c17d884bc98bdd673c3c9334df64842f7cfd0969
├── Screenshots/
│   ├── 01-login.png
│   ├── 02-dashboard.png
│   ├── 03-candidate-list.png
│   ├── 04-add-candidate-form.png
│   └── 05-add-candidate-filled.png
<<<<<<< HEAD
├── Code0-AI-Development-Experience.md
=======
>>>>>>> c17d884bc98bdd673c3c9334df64842f7cfd0969
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js
│   │   │   └── seedSuperAdmin.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── candidateController.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   ├── errors.js
│   │   │   └── validate.js
│   │   ├── models/
│   │   │   ├── Candidate.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── candidateRoutes.js
│   │   ├── utils/
│   │   │   └── asyncHandler.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CandidateModal.jsx
│   │   │   └── Guard.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── AuthPage.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   ├── index.html
│   └── package.json
├── .gitignore
└── README.md
```

## 6. Installation Instructions

### Prerequisites

Install the following before starting the project:

- Node.js 18.18 or later (Node.js 20 LTS recommended).
- npm 9 or later.
- MongoDB Community Server running locally, or a MongoDB Atlas connection string.
- A terminal or command prompt.

### Get the project ready

Extract the project ZIP and open a terminal in the extracted `Hiring -  Frigga` folder.

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies in a second terminal:

```bash
cd frontend
npm install
```

## 7. Environment Variables

Create a `.env` file inside the `backend` folder by copying `backend/.env.example`. Replace example values with your own local configuration. Do not commit `.env` files or real secrets to source control.

Example backend configuration:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/hiring-frigga
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173

SUPERADMIN_NAME=HIring-Frigga Super Admin
SUPERADMIN_EMAIL=admin@example.com
SUPERADMIN_PASSWORD=replace-with-a-strong-password
```

Create a `.env` file inside the `frontend` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

### Environment variable reference

| Variable | Used by | Purpose |
|---|---|---|
| `PORT` | Backend | Express server port; defaults to `5000` in the server code. |
| `NODE_ENV` | Backend | Runtime environment label. |
| `MONGODB_URI` | Backend | MongoDB connection string. Required. |
| `JWT_SECRET` | Backend | Secret used to sign and verify JWTs. Set a strong private value. |
| `JWT_EXPIRES_IN` | Backend | JWT expiry duration; defaults to `1d`. |
| `CLIENT_URL` | Backend | Allowed frontend origin(s), comma-separated. |
| `SUPERADMIN_NAME` | Backend | Name used when creating the built-in Super Admin. |
| `SUPERADMIN_EMAIL` | Backend | Email used for the built-in Super Admin. |
| `SUPERADMIN_PASSWORD` | Backend | Initial password used when creating the built-in Super Admin. |
| `VITE_API_URL` | Frontend | Base URL for the backend API, including `/api`. |

The backend seeds the Super Admin if the configured account does not already exist. The initial credentials are determined by the values in the backend `.env` file. Change the example password before using the application beyond local development.

## 8. How to Run Frontend and Backend

Make sure MongoDB is running and both `.env` files are configured.

### Start the backend

From the project root:

```bash
cd backend
npm run dev
```

The API should be available at:

```text
http://localhost:5000
```

Check the backend health endpoint:

```text
http://localhost:5000/api/health
```

A successful response is:

```json
{
  "status": "ok",
  "service": "HIring-Frigga-api"
}
```

### Start the frontend

Open a second terminal from the project root:

```bash
cd frontend
npm run dev
```

Open the Vite URL shown in the terminal, normally:

```text
http://localhost:5173
```

The frontend uses `VITE_API_URL` to connect to the backend.

### Production frontend build

From the `frontend` folder:

```bash
npm run build
npm run preview
```

## 9. API Documentation

Base URL:

```text
http://localhost:5000/api
```

All request and response bodies use JSON unless otherwise stated.

### Authentication endpoints

| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| `POST` | `/auth/register` | Public | Register a recruiter account. |
| `POST` | `/auth/login` | Public | Authenticate and receive a JWT. |
| `GET` | `/auth/me` | Bearer token | Return the currently authenticated user. |

**Register request example**

```json
{
  "name": "Sravan Kodela",
  "email": "sravan@example.com",
  "password": "replace-with-a-secure-password"
}
```

Registration requires a name of 2–60 characters, a valid email address, and a password of at least 8 characters. A duplicate email returns HTTP `409`.

**Login request example**

```json
{
  "email": "sravan@example.com",
  "password": "replace-with-a-secure-password"
}
```

Successful registration and login return a token and user object. Use the returned token for protected endpoints:

```text
Authorization: Bearer <JWT>
```

### Candidate endpoints

All candidate endpoints require authentication.

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/candidates` | List the signed-in user's candidates. |
| `POST` | `/candidates` | Create a candidate. |
| `GET` | `/candidates/:id` | Get one candidate by ID. |
| `PATCH` | `/candidates/:id` | Update candidate fields. |
| `DELETE` | `/candidates/:id` | Delete a candidate. |
| `GET` | `/candidates/stats/summary` | Get total candidates and counts by stage. |

**List query parameters**

| Parameter | Description |
|---|---|
| `search` | Optional case-insensitive search across candidate name, email, and role. |
| `stage` | Optional filter: `Applied`, `Screening`, `Interview`, `Offered`, `Hired`, or `Rejected`. |

Example:

```text
GET /api/candidates?search=developer&stage=Interview
```

**Create candidate request example**

```json
{
  "name": "Candidate Name",
  "email": "candidate@example.com",
  "phone": "+91 90000 00000",
  "role": "Frontend Developer",
  "experience": 2,
  "source": "LinkedIn",
  "stage": "Applied",
  "notes": "Initial profile review pending."
}
```

Required fields for creation: `name`, `email`, and `role`. Supported sources are `LinkedIn`, `Naukri`, `Referral`, `Company Website`, and `Other`. Supported stages are `Applied`, `Screening`, `Interview`, `Offered`, `Hired`, and `Rejected`.

**Summary response shape**

```json
{
  "stats": {
    "total": 1,
    "stages": {
      "Applied": 1,
      "Screening": 0,
      "Interview": 0,
      "Offered": 0,
      "Hired": 0,
      "Rejected": 0
    }
  }
}
```

The values above are illustrative response data, not live database results.

### Common HTTP responses

| Status | Meaning |
|---|---|
| `200` | Request completed successfully. |
| `201` | Resource created successfully. |
| `400` | Validation failed or candidate ID is invalid. |
| `401` | Authentication is missing, invalid, or expired. |
| `404` | API route or candidate was not found. |
| `409` | Registration email already exists. |
| `500` | Unexpected server error. |

## 10. Testing Instructions and Results

### Manual test checklist

Run the backend and frontend with MongoDB available, then verify:

- [ ] Health endpoint returns `status: ok`.
- [ ] A recruiter can register with valid details.
- [ ] A recruiter can log in with valid credentials.
- [ ] Invalid credentials are rejected.
- [ ] Duplicate registration email is rejected.
- [ ] Protected endpoints reject requests without a valid bearer token.
- [ ] A candidate can be created with valid details.
- [ ] Candidate details can be retrieved, updated, and deleted.
- [ ] Search matches candidate name, email, and role.
- [ ] Stage filtering returns candidates in the selected stage.
- [ ] Dashboard summary reflects candidate stage counts.
- [ ] One user cannot read, update, or delete another user's candidate records.
- [ ] Invalid candidate input is rejected by validation.

### Test results status

**Execution status for this README:** Tests have not been run as part of preparing this document. No pass/fail results are claimed. Run the checklist above in your local environment and record the actual outcome before submitting the project.

| Test area | Result |
|---|---|
| Automated test suite | No test script or test suite is currently defined in the supplied package scripts. |
| Manual functional tests | Not executed for this README. |
| Frontend production build | Not executed for this README. |
| API / database integration | Requires a running MongoDB instance and configured environment variables; not verified here. |

## 11. Screenshots

The `screenshots/` directory contains the five UI preview images associated with this README:

### 1. Login page
### 2. Dashboard
### 3. Candidate list
### 4. Add candidate form
### 5. Add candidate form with Sravan sample profile details
The above screnshots are placed in Screenshot folder you can check there...

**Screenshot note:** These files are UI preview images prepared for the project documentation. They should not be represented as verified captures from a successfully running live application. Replace them with fresh Chrome screenshots from your local running application if your submission requires actual runtime evidence. Use fictional or approved sample candidate data and avoid exposing real personal information.

## 12. Known Limitations

- The frontend stores the JWT in browser; production deployments should evaluate secure HTTP-only cookies and appropriate CSRF protection.
- Email notifications are not implemented.
- Resume upload and resume parsing are not implemented.
- Interview calendar integration is not implemented.
- Candidate pagination is not implemented.
- Production deployment configuration, HTTPS, monitoring, and secrets management must be completed before public deployment.
- The project currently has no automated test suite defined in its npm scripts.
- The built-in Super Admin seed is an initial account bootstrap mechanism; account administration and password reset workflows are not a complete admin-management module.


## 13. Code0 AI Development Experience

I used Code0 to understand the project structure, review important backend and frontend functionalities, and identify possible issues. I also independently checked the source code to understand how the application works.

| **Activity** | **Actual Code0 prompt / task used** | **What I independently verified** | **Actual outcome** |
|---|---|---|---|
| Project Architecture | Asked Code0 to explain the backend and frontend folders, how React communicates with Express, and what the important files do. | Checked the project's folder structure and source files, including Express routes, React pages, and API service. | Understood the frontend-to-backend request flow and each application's main responsibilities. |
| API Validation | Asked Code0 to review candidate creation, explain its validation flow, and identify missing validations or possible bugs. | Checked the candidate route, controller, Mongoose model, and error middleware. | Identified that candidate email input is validated before trimming, while `phone`, `source`, and `notes` mainly rely on Mongoose schema validation. Also discussed whether duplicate candidate emails should be allowed per recruiter. |
| MongoDB Models | Asked Code0 to explain the User and Candidate models, their fields, and how candidates are linked to users. | Checked both Mongoose schemas and the candidate controller. | Learned how schemas define field types, defaults, and validation rules. Understood that the User and Candidate models use `users` and `candidates` collections, and each candidate's `owner` ObjectId refers to a user. |
| Authentication | Asked Code0 to explain how login tokens and protected candidate routes work while understanding the project architecture. | Checked password hashing with bcrypt, JWT verification in protected routes, and candidate queries scoped to the authenticated user. | Confirmed that passwords are hashed, protected routes verify JWT tokens, and candidate records are accessed based on the logged-in user's ID. A broader authentication security review is still needed. |
| Error Handling | Asked Code0 to explain how API errors are handled and identify possible error scenarios in candidate operations. | Reviewed the error middleware, validation middleware, async handler, and candidate API operations. | Understood how validation errors and unexpected API errors are handled. Identified test cases such as invalid candidate IDs, missing required fields, unauthorized requests, and requests for candidates that do not exist. |

**Note:** Code0 was used as a support tool for understanding and reviewing the application. The source code was independently checked to understand the actual implementation. The activities and outcomes above describe the work reviewed and should only be treated as completed tests where they were actually executed.
 

 ---- For an detailed Understanding of CODE0 I have mentioned everything in file as mentioned CODE0-AI-DEVELOPMENT-EXPERIENCE.md
 ---- In that file We have the Detailed Understanding of CODE0 and prompts also mentioned in that and My Understading of CODE0 also Mentioned........

## 14. Future Improvements

- Add candidate pagination and configurable sorting.
- Add resume upload, storage, and resume parsing.
- Add interview scheduling and calendar integration.
- Add email notifications for interview and hiring-stage updates.
- Add richer recruiter and administrator permission management.
- Add candidate activity history and audit logs.
- Add export to CSV or Excel.
- Add automated unit, API integration, and end-to-end tests.
- Add password reset and account recovery.
- Improve production readiness with secure cookie-based authentication, deployment configuration, monitoring, and backups.

---

**Prepared for:** Sravan Kodela  
**Project:** HIring-Frigga — Recruitment & Candidate Management System
