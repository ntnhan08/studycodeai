# StudyCode AI - Web App AI Tutor Chống Học Vẹt

**Tagline:** Learn to Code. Don't Learn to Copy.

## Overview

StudyCode AI là web app dành cho sinh viên CNTT, giúp sinh viên tự suy nghĩ, tự viết code và thực sự hiểu bài thay vì phụ thuộc vào AI để lấy đáp án.

## Architecture

### Frontend
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Monaco Editor
- React Query

### Backend
- Python FastAPI
- SQLAlchemy
- PostgreSQL
- Redis
- Docker Sandbox

### AI Agents
- Tutor Agent
- Debugger Agent
- Examiner Agent
- Recommendation Agent
- Learning Analyst

## Project Structure

```
studycode-ai/
├── frontend/          # Next.js application
│   ├── app/           # Pages and routing
│   ├── components/    # Reusable UI components
│   ├── features/      # Feature-specific modules
│   ├── hooks/         # Custom React hooks
│   ├── lib/           # Utilities and helpers
│   ├── types/         # TypeScript types
│   └── public/        # Static assets
│
├── backend/           # FastAPI application
│   ├── app/
│   │   ├── api/       # API routes
│   │   ├── models/    # SQLAlchemy models
│   │   ├── schemas/   # Pydantic schemas
│   │   ├── services/  # Business logic
│   │   ├── ai/        # AI agents
│   │   ├── sandbox/   # Code execution sandbox
│   │   └── core/      # Core configuration
│   ├── migrations/    # Database migrations
│   └── tests/         # Backend tests
│
├── database/          # Database scripts
├── docs/              # Documentation
├── .env.example       # Environment variables template
├── docker-compose.yml # Docker orchestration
└── README.md
```

## Features

### Phase 1 (MVP Core)
- [x] Landing Page
- [ ] Authentication (Email/Password, Google)
- [ ] Dashboard
- [ ] Problem Library
- [ ] Coding Workspace
- [ ] Monaco Editor
- [ ] Code Execution (Sandbox)

### Phase 2 (AI Features)
- [ ] AI Tutor (Socratic Mode)
- [ ] Hint Ladder System
- [ ] AI Debugger
- [ ] Understanding Check

### Phase 3 (Advanced)
- [ ] Progress Tracking
- [ ] Mistake Memory
- [ ] Personalized Recommendations
- [ ] Knowledge Map

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.10+
- PostgreSQL 15+
- Redis 7+
- Docker & Docker Compose

### Installation

1. Clone repository:
```bash
git clone <repository-url>
cd studycode-ai
```

2. Setup environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Start services with Docker:
```bash
docker-compose up -d
```

4. Install dependencies:

Frontend:
```bash
cd frontend
npm install
```

Backend:
```bash
cd backend
pip install -r requirements.txt
```

5. Run database migrations:
```bash
cd backend
alembic upgrade head
```

6. Start development servers:

Frontend:
```bash
cd frontend
npm run dev
```

Backend:
```bash
cd backend
uvicorn app.main:app --reload
```

## Security

- Password hashing (bcrypt)
- JWT authentication
- Input validation
- Rate limiting
- SQL injection protection
- XSS protection
- Secure headers
- Sandboxed code execution

## Learning Principles

1. **Think Before Code** - AI guides students to think before providing solutions
2. **Socratic Method** - AI asks questions instead of giving direct answers
3. **Hint Ladder** - Progressive hints from conceptual to implementation
4. **Understanding Check** - Verify comprehension after solving
5. **Mistake Tracking** - Learn from repeated errors

## API Endpoints

### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`

### Problems
- `GET /api/problems`
- `GET /api/problems/{id}`

### Submissions
- `POST /api/submissions`
- `GET /api/submissions/{id}`

### AI
- `POST /api/ai/hint`
- `POST /api/ai/debug`
- `POST /api/ai/explain`
- `POST /api/ai/understanding`

### Progress
- `GET /api/progress`
- `GET /api/mistakes`
- `GET /api/recommendations`

## License

MIT License
