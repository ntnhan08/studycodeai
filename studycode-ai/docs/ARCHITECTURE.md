# StudyCode AI Architecture Documentation

## System Overview

StudyCode AI is a web application designed to help computer science students learn programming through guided practice, AI-assisted debugging, and progressive hint systems. The architecture follows modern best practices for security, scalability, and maintainability.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Layer                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Next.js 14 Frontend                      │   │
│  │  - Landing Page                                       │   │
│  │  - Authentication                                     │   │
│  │  - Dashboard                                          │   │
│  │  - Problem Library                                    │   │
│  │  - Coding Workspace (Monaco Editor)                   │   │
│  │  - Progress Tracking                                  │   │
│  │  - Mistake History                                    │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ HTTPS / WebSocket
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                       API Gateway Layer                      │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              FastAPI Backend                          │   │
│  │  - REST API Endpoints                                 │   │
│  │  - Authentication & Authorization (JWT)               │   │
│  │  - Request Validation (Pydantic)                      │   │
│  │  - Rate Limiting                                      │   │
│  │  - CORS Handling                                      │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   Service    │    │     AI       │    │   Sandbox    │
│    Layer     │    │   Agents     │    │   Service    │
│              │    │              │    │              │
│ - Auth       │    │ - Tutor      │    │ - Code       │
│ - Problems   │    │ - Debugger   │    │   Execution  │
│ - Submission │    │ - Examiner   │    │ - Resource   │
│ - Progress   │    │ - Recommender│    │   Limits     │
│ - Mistakes   │    │ - Analyst    │    │ - Security   │
└──────────────┘    └──────────────┘    └──────────────┘
        │                     │                     │
        │                     │                     │
        ▼                     ▼                     ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│  PostgreSQL  │    │   OpenAI     │    │   Docker     │
│  Database    │    │     API      │    │  Containers  │
│              │    │              │    │              │
│ - Users      │    │ GPT-4o-mini  │    │ Isolated     │
│ - Problems   │    │              │    │ Execution    │
│ - Submissions│    │              │    │ Environment  │
│ - Knowledge  │    │              │    │              │
│ - Mistakes   │    │              │    │              │
└──────────────┘    └──────────────┘    └──────────────┘
        ▲
        │
┌──────────────┐
│    Redis     │
│    Cache     │
│              │
│ - Sessions   │
│ - Rate Limit │
│ - Temp Data  │
└──────────────┘
```

## Technology Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Code Editor**: Monaco Editor (@monaco-editor/react)
- **State Management**: Zustand
- **Data Fetching**: React Query (@tanstack/react-query)
- **Authentication**: NextAuth.js
- **UI Components**: Custom with Radix primitives

### Backend
- **Framework**: FastAPI
- **Language**: Python 3.11+
- **Database ORM**: SQLAlchemy 2.0
- **Validation**: Pydantic v2
- **Authentication**: JWT (python-jose)
- **Password Hashing**: bcrypt (passlib)
- **Database Migrations**: Alembic

### Database
- **Primary**: PostgreSQL 15+
- **Cache**: Redis 7+
- **Features**: UUID primary keys, JSONB for flexible data, ARRAY types

### AI Integration
- **Provider**: OpenAI API
- **Model**: GPT-4o-mini (configurable)
- **Agents**: 
  - Tutor Agent (Socratic questioning)
  - Debugger Agent (error analysis)
  - Examiner Agent (understanding checks)
  - Recommendation Agent (personalized learning)
  - Learning Analyst (progress tracking)

### Code Execution
- **Technology**: Docker containers
- **Isolation**: Network isolation, resource limits
- **Languages**: Python, C++, Java (MVP)
- **Security**: Time limits, memory limits, CPU limits, no network access

## Database Schema

### Core Tables

#### users
- id (UUID, PK)
- email (unique, indexed)
- password_hash
- full_name
- is_active
- created_at, updated_at
- last_login_at

#### problems
- id (UUID, PK)
- title, slug (unique)
- description (TEXT)
- difficulty (ENUM: easy/medium/hard)
- topic, subtopic
- tags (ARRAY)
- examples (JSONB)
- starter_code (JSONB)
- constraints, input_format, output_format

#### submissions
- id (UUID, PK)
- user_id (FK), problem_id (FK)
- code (TEXT)
- language
- status (ENUM)
- test_results (JSONB)
- hints_used
- attempts_count

#### knowledge_nodes
- id (UUID, PK)
- name, category
- parent_id (self-reference)
- prerequisites (ARRAY of UUIDs)
- related_problems (ARRAY of UUIDs)

#### user_knowledge
- user_id, node_id (composite unique)
- mastery_score (0-100)
- strength_level (ENUM)
- problems_solved

#### mistakes
- id (UUID, PK)
- user_id (FK)
- mistake_type (indexed)
- occurrence_count
- is_resolved
- recommended_practice (ARRAY)

## API Design

### Authentication
```
POST   /api/auth/register     - Create new account
POST   /api/auth/login        - Login (returns JWT)
GET    /api/auth/me           - Get current user
POST   /api/auth/refresh      - Refresh access token
POST   /api/auth/logout       - Invalidate tokens
```

### Problems
```
GET    /api/problems          - List problems (with filters)
GET    /api/problems/{id}     - Get problem details
POST   /api/problems/submit   - Submit solution
GET    /api/problems/{id}/hints - Get hint ladder
```

### Submissions
```
POST   /api/submissions       - Create submission
GET    /api/submissions/{id}  - Get submission results
GET    /api/submissions       - List user submissions
```

### AI Services
```
POST   /api/ai/hint           - Get contextual hint
POST   /api/ai/debug          - Debug code with AI
POST   /api/ai/explain        - Explain solution
POST   /api/ai/understanding  - Understanding check
GET    /api/ai/recommendations - Get personalized recommendations
```

### Progress
```
GET    /api/progress          - Get overall progress
GET    /api/progress/knowledge - Knowledge map
GET    /api/mistakes          - Get mistake history
PUT    /api/mistakes/{id}     - Mark mistake as resolved
```

## Security Architecture

### Authentication Flow
1. User registers/logs in → Backend validates credentials
2. Backend generates JWT access token (30 min) + refresh token (7 days)
3. Frontend stores tokens in localStorage (consider httpOnly cookies for production)
4. All protected routes require Bearer token in Authorization header
5. Token validation on every request via middleware

### Password Security
- Minimum 8 characters
- Hashed with bcrypt (cost factor 12)
- Never stored or transmitted in plain text
- Rate limiting on login attempts

### Code Execution Security
```yaml
Sandbox Configuration:
  timeout: 5 seconds
  memory_limit: 128 MB
  cpu_limit: 1.0 cores
  processes: 1
  network: disabled
  filesystem: read-only except /workspace
```

### Input Validation
- All inputs validated with Pydantic schemas
- SQL injection prevention via SQLAlchemy ORM
- XSS prevention via React's automatic escaping
- CSRF protection via token validation

### Rate Limiting
- Implemented via Redis
- Different limits per endpoint type:
  - Auth: 10 requests/minute
  - Submissions: 20 requests/minute
  - AI endpoints: 10 requests/minute
  - General: 100 requests/minute

## AI Agent Architecture

### Orchestrator Pattern
```python
class AIOrchestrator:
    def route_request(self, request_type, context):
        if request_type == "hint":
            return TutorAgent(context).generate_hint()
        elif request_type == "debug":
            return DebuggerAgent(context).analyze_error()
        elif request_type == "understanding":
            return ExaminerAgent(context).generate_questions()
        # ... etc
```

### Tutor Agent (Socratic Method)
**Goal**: Guide students without giving direct answers

**Behavior**:
- Ask leading questions
- Provide conceptual hints first
- Progressively reveal more detail
- Never show complete solution in Learn mode

**Prompt Template**:
```
You are a Socratic tutor helping a student with {problem_title}.
Student's current code: {code}
Student's question: {question}

DO NOT provide the solution directly.
Instead, ask a guiding question that helps them discover the answer.
Current hint level: {level}/5

Response:
```

### Debugger Agent
**Goal**: Help students understand and fix errors

**Input**: Code + Error message + Test results
**Output**: 
- Error location
- Root cause explanation
- Conceptual fix suggestion (not code)

### Examiner Agent
**Goal**: Verify understanding after successful submission

**Generates 2-5 questions**:
- Algorithm correctness
- Time/space complexity
- Edge cases
- Alternative approaches

### Recommendation Agent
**Goal**: Suggest next problems based on:
- Current mastery levels
- Recent mistakes
- Difficulty progression
- Topic coverage

## Code Execution Flow

```
User clicks "Run"
    ↓
Frontend sends code to backend
    ↓
Backend validates request & user quota
    ↓
Backend creates Docker container
    ↓
Container compiles code (if needed)
    ↓
Container executes with test cases
    ↓
Results collected (stdout, stderr, exit code)
    ↓
Container destroyed
    ↓
Results returned to frontend
    ↓
If error → AI Debugger analyzes
If success → AI Examiner generates questions
```

## Frontend Architecture

### Directory Structure
```
frontend/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth layout group
│   │   ├── login/
│   │   └── register/
│   ├── dashboard/
│   ├── problems/
│   │   ├── page.tsx       # Problem list
│   │   └── [id]/          # Problem workspace
│   ├── progress/
│   ├── mistakes/
│   └── profile/
├── components/
│   ├── ui/                # Base UI components
│   ├── editor/            # Code editor components
│   ├── problems/          # Problem-related components
│   └── ai/                # AI interaction components
├── features/
│   ├── auth/              # Auth feature module
│   ├── problems/          # Problems feature module
│   ├── submissions/       # Submissions feature module
│   └── progress/          # Progress feature module
├── hooks/                 # Custom React hooks
├── lib/                   # Utilities
│   ├── api.ts             # API client
│   ├── auth.ts            # Auth utilities
│   └── utils.ts           # General utilities
└── types/                 # TypeScript types
```

### State Management
- **Server State**: React Query (caching, background updates)
- **Client State**: Zustand (lightweight, simple)
- **Form State**: React Hook Form (for complex forms)

## Performance Optimizations

### Frontend
- Lazy loading Monaco Editor
- Virtual scrolling for long lists
- Debounced code changes (don't send on every keystroke)
- Image optimization via Next.js Image component
- Static generation for landing page

### Backend
- Database query optimization (indexes, eager loading)
- Redis caching for frequently accessed data
- Connection pooling (SQLAlchemy)
- Async endpoints for I/O operations

### Database
- Indexes on foreign keys and search columns
- Materialized views for complex aggregations
- Partitioning for large tables (submissions)

## Deployment Architecture

```
┌─────────────────────────────────────────────────────┐
│                  Cloud Provider                      │
│                                                      │
│  ┌─────────────┐    ┌─────────────┐                │
│  │   Vercel    │    │   Railway   │                │
│  │  Frontend   │    │   Backend   │                │
│  └─────────────┘    └─────────────┘                │
│         │                  │                        │
│         └────────┬─────────┘                        │
│                  │                                   │
│  ┌───────────────┴───────────────┐                  │
│  │        Managed Services       │                  │
│  │  ┌─────────┐  ┌────────────┐  │                  │
│  │  │ Neon    │  │  Upstash   │  │                  │
│  │  │ Postgres│  │   Redis    │  │                  │
│  │  └─────────┘  └────────────┘  │                  │
│  └───────────────────────────────┘                  │
│                                                      │
│  ┌─────────────────────────────────┐                │
│  │      Docker Sandbox Cluster     │                │
│  │      (isolated network)         │                │
│  └─────────────────────────────────┘                │
└─────────────────────────────────────────────────────┘
```

## Monitoring & Observability

### Logging
- Structured logging (JSON format)
- Log levels: DEBUG, INFO, WARNING, ERROR
- Correlation IDs for request tracing

### Metrics to Track
- API response times (p50, p95, p99)
- Code execution success rate
- AI agent usage patterns
- User engagement metrics
- Error rates by type

### Alerting
- High error rates (>1%)
- Slow API responses (>1s p95)
- Sandbox failures
- Database connection issues

## Development Workflow

### Local Development
```bash
# Start all services
docker-compose up -d

# Install dependencies
cd frontend && npm install
cd ../backend && pip install -r requirements.txt

# Run migrations
cd backend && alembic upgrade head

# Start dev servers
cd frontend && npm run dev
cd backend && uvicorn app.main:app --reload
```

### Testing Strategy
- **Unit Tests**: Pytest for backend, Jest for frontend
- **Integration Tests**: API endpoint testing
- **E2E Tests**: Playwright for critical user flows
- **Load Tests**: Locust for performance testing

### CI/CD Pipeline
1. Lint & Type Check
2. Unit Tests
3. Integration Tests
4. Build & Deploy to Staging
5. E2E Tests on Staging
6. Deploy to Production

## Future Considerations

### Scalability
- Horizontal scaling of backend instances
- Read replicas for database
- CDN for static assets
- Queue system for code execution (Celery/RQ)

### Features for Phase 2+
- Real-time collaboration (WebSockets)
- Video explanations
- Community solutions (after solving)
- Contest mode
- Mobile app (React Native)

### Advanced AI Features
- Fine-tuned model for coding education
- Multi-modal input (hand-drawn diagrams)
- Voice interaction
- Personalized learning paths

## Conclusion

This architecture prioritizes:
1. **Security**: Sandboxed execution, secure authentication, input validation
2. **Performance**: Caching, optimized queries, lazy loading
3. **Scalability**: Stateless backend, managed services, containerization
4. **Maintainability**: Clear separation of concerns, typed code, comprehensive testing
5. **Learning Effectiveness**: Socratic AI, progressive hints, mistake tracking

The MVP focuses on core functionality while maintaining architectural integrity for future expansion.
