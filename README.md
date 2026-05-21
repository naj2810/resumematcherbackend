# NJ Resume Lab - AI Backend Service

NJ Resume Lab Backend is an enterprise-grade, highly secure Express API written in TypeScript. It forms the core intelligence engine of the Resume Lab pipeline, managing PDF resume parsing, state database records, plan-based user limitations, and direct interfaces with the **Anthropic Claude AI API** for intelligent ATS matching, interview preparation, and real-time candidate copilot chat.

---

## 🚀 Key Engineering Features
* **Semantic ATS Scoring Engine**: Compares raw parsed resume text directly with target job descriptions using the Claude-3-Haiku model to deliver a compatibility score (0-100), identify gap skills, and generate actionable improvement bullet points.
* **Contextual Resume Copilot Chat**: An interactive multi-turn prompt engineering service allowing hiring managers and candidates to chat directly with the resume context.
* **PDF Parse & Compilation Service**: Dynamically extracts textual content from binary PDF uploads using `pdf-parse` and compiles tailored resumes on-the-fly into clean, styled PDFs using `pdfkit`.
* **SaaS Tier Restrictions**: Built-in plan authorization middleware that tracks and restricts free tier users (e.g. limit of 3 resume uploads) and unlocks premium features (unlimited compiles, PDF downloads) for premium users.
* **Enterprise Security Integration**: Secures all controllers and routes using **Auth0** JSON Web Token (JWT) verification middleware (`express-oauth2-jwt-bearer`).
* **Resilient Database Configuration**: Seamlessly connects to **MongoDB Atlas** in production, while falling back to a fully local in-memory Mongo server (`mongodb-memory-server`) to ensure zero-config local testing.

---

## 🛠️ Technology Stack
* **Runtime**: Node.js
* **Framework**: Express.js
* **Programming Language**: TypeScript
* **Database & ODM**: MongoDB & Mongoose
* **AI Core**: `@anthropic-ai/sdk` (Claude-3-Haiku)
* **Security & Auth**: `express-oauth2-jwt-bearer` & `jsonwebtoken`
* **File Uploads**: `multer` (Handling binary buffers)
* **Parsing & Rendering**: `pdf-parse` & `pdfkit`
* **Local In-Memory DB**: `mongodb-memory-server`

---

## 📦 Directory Structure
```text
backend/
├── src/
│   ├── app.ts                 # Main Express app configuration & middleware pipeline
│   ├── config/
│   │   ├── anthropic.ts       # Anthropic Client configuration
│   │   └── db.ts              # MongoDB Atlas connection & memory fallback logic
│   ├── controllers/
│   │   ├── aiController.ts    # Handlers for ATS scoring, tailoring, interview prep, PDF download, and Copilot chat
│   │   ├── authController.ts  # Handlers for Auth0 user profile syncing and metadata updates
│   │   ├── jobController.ts   # Handlers for target job CRUD operations
│   │   └── resumeController.ts# Handlers for PDF upload parsing and document storage
│   ├── middleware/
│   │   └── auth.ts            # Auth0 checkJwt verification and req.user injection middleware
│   ├── models/
│   │   ├── Job.ts             # Mongoose Schema for target job postings
│   │   ├── Resume.ts          # Mongoose Schema for resume file binary buffers and parsed strings
│   │   └── User.ts            # Mongoose Schema for candidate accounts, usage metrics, and plans
│   ├── routes/
│   │   ├── aiRoutes.ts        # Routes for Claude AI pipelines
│   │   ├── authRoutes.ts      # Routes for user sync and profile operations
│   │   ├── jobRoutes.ts       # Routes for job management
│   │   └── resumeRoutes.ts    # Routes for resume upload processing
│   └── services/
│       ├── aiService.ts       # Deep prompting schemas for Claude matching and chat
│       ├── pdfGeneratorService.ts # PDFKit compilation for resume PDF downloads
│       └── pdfService.ts      # PDF-parse dynamic text parsing logic
├── tsconfig.json              # TypeScript compilation specifications
└── package.json               # Node.js dependencies and run scripts
```

---

## 🛣️ API Reference

### 🔐 Authentication & User Sync
* `POST /api/auth/sync` - Synchronizes the logged-in Auth0 user profile with the MongoDB user store.
* `GET /api/auth/me` - Retrieves the currently authenticated user's profile and plan info.
* `PUT /api/auth/profile` - Updates user profile details and profile picture (via multipart/form-data).

### 📄 Resume Management
* `POST /api/resumes/upload` - Processes, parses, and saves a PDF resume (multipart/form-data).
* `GET /api/resumes` - Retrieves all parsed resumes uploaded by the authenticated user.

### 💼 Job Target Management
* `POST /api/jobs/add` - Saves a new target job description (Requires `title` and `description`).
* `GET /api/jobs` - Retrieves all saved target jobs for the authenticated user.

### 🧠 Claude AI Integration
* `POST /api/ai/match` - Calculates candidate matching compatibility score (0-100), missing skills, and suggestions.
* `POST /api/ai/improve` - Tailors resume achievements to perfectly align with a target job (Premium only).
* `POST /api/ai/interview` - Auto-generates structured technical, HR, and scenario-based interview prep questions.
* `POST /api/ai/download-pdf` - Generates and downloads the improved resume in downloadable PDF format.
* `POST /api/ai/chat` - Engages in real-time, context-bounded interactive chat with the parsed resume data.

---

## 🔧 Installation & Local Setup

1. **Clone and Navigate**:
   ```bash
   cd backend
   ```
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Configure Environment Variables**:
   Create a `.env` file in the root of the `/backend` folder:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string # Leave empty to use local in-memory Mongo
   AUTH0_AUDIENCE=jobmatcher-api
   AUTH0_ISSUER_BASE_URL=https://your-auth0-domain.us.auth0.com/
   ANTHROPIC_API_KEY=your_claude_api_key
   ```
4. **Run Development Server**:
   ```bash
   npm run dev
   ```
5. **Build for Production**:
   ```bash
   npm run build
   ```

---

## ☁️ Deployment (Render Web Service)
1. Set the **Root Directory** setting to `backend`.
2. Configure the **Build Command** to: `npm install && npm run build`
3. Configure the **Start Command** to: `npm start`
4. Add all environment variables (except `PORT`, which Render sets automatically) in the Render Env console.
5. In your MongoDB Atlas panel, ensure **IP Access List** whitelists `0.0.0.0/0` to allow the Render server to establish a connection.
