from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List, Dict, Any
from datetime import datetime


# Auth schemas
class UserRegister(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=8)
    full_name: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class UserResponse(BaseModel):
    id: str
    email: EmailStr
    full_name: Optional[str] = None
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


# Problem schemas
class ProblemBase(BaseModel):
    title: str
    slug: str
    description: str
    difficulty: str
    topic: Optional[str] = None
    tags: Optional[List[str]] = None


class ProblemCreate(ProblemBase):
    examples: Dict[str, Any]
    starter_code: Dict[str, str]


class ProblemResponse(ProblemBase):
    id: str
    input_format: Optional[str] = None
    output_format: Optional[str] = None
    constraints: Optional[str] = None
    examples: Dict[str, Any]
    expected_time_complexity: Optional[str] = None
    expected_space_complexity: Optional[str] = None
    starter_code: Dict[str, str]
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


class ProblemListResponse(BaseModel):
    problems: List[ProblemResponse]
    total: int


# Submission schemas
class SubmissionCreate(BaseModel):
    problem_id: str
    code: str
    language: str


class SubmissionTestResult(BaseModel):
    test_id: str
    status: str
    actual_output: Optional[str] = None
    expected_output: Optional[str] = None
    execution_time_ms: Optional[int] = None
    memory_usage_mb: Optional[int] = None
    error_message: Optional[str] = None


class SubmissionResponse(BaseModel):
    id: str
    problem_id: str
    code: str
    language: str
    status: str
    execution_time_ms: Optional[int] = None
    memory_usage_mb: Optional[int] = None
    test_results: Dict[str, Any]
    is_correct: bool
    attempts_count: int
    hints_used: int
    created_at: datetime

    class Config:
        from_attributes = True


# AI schemas
class HintRequest(BaseModel):
    problem_id: str
    current_code: Optional[str] = None
    previous_hints: int = 0


class HintResponse(BaseModel):
    hint_level: int
    hint_text: str
    hint_type: str


class DebugRequest(BaseModel):
    problem_id: str
    code: str
    language: str
    error_message: Optional[str] = None
    test_results: Optional[Dict[str, Any]] = None


class DebugResponse(BaseModel):
    analysis: str
    location: Optional[str] = None
    cause: Optional[str] = None
    suggestion: str


class UnderstandingCheckRequest(BaseModel):
    problem_id: str
    submission_id: str
    code: str


class UnderstandingQuestion(BaseModel):
    question: str
    type: str


class UnderstandingCheckResponse(BaseModel):
    questions: List[UnderstandingQuestion]


class UnderstandingAnswer(BaseModel):
    question_id: str
    answer: str


class UnderstandingScore(BaseModel):
    algorithm_understanding: float
    code_understanding: float
    edge_cases: float
    complexity: float
    overall: float


# Progress schemas
class KnowledgeNodeResponse(BaseModel):
    id: str
    name: str
    category: str
    mastery_score: float = 0
    strength_level: str = "novice"


class ProgressResponse(BaseModel):
    overall_knowledge: float
    problems_solved: int
    accuracy: float
    streak: int
    knowledge_by_category: Dict[str, float]
    weak_topics: List[str]
    recent_activity: List[Dict[str, Any]]


class MistakeResponse(BaseModel):
    id: str
    mistake_type: str
    description: Optional[str] = None
    occurrence_count: int
    last_occurrence_at: datetime
    is_resolved: bool
    recommended_practice: List[str]


# Dashboard schemas
class DashboardStats(BaseModel):
    problems_solved: int
    total_submissions: int
    accuracy: float
    current_streak: int
    longest_streak: int
    average_score: float


class ContinueLearningItem(BaseModel):
    problem_id: str
    problem_title: str
    progress: float
    last_attempt: datetime


class DashboardResponse(BaseModel):
    stats: DashboardStats
    continue_learning: Optional[ContinueLearningItem] = None
    weak_topics: List[Dict[str, Any]]
    recommended_problems: List[ProblemResponse]
