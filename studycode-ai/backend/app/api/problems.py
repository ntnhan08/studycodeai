from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import Optional, List
from app.models.database import SessionLocal, Problem, Submission
from app.schemas.schemas import ProblemResponse, ProblemListResponse, SubmissionCreate, SubmissionResponse
from app.api.auth import get_current_user
from app.models.database import User

router = APIRouter(prefix="/problems", tags=["problems"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("", response_model=ProblemListResponse)
def list_problems(
    difficulty: Optional[str] = Query(None),
    topic: Optional[str] = Query(None),
    language: Optional[str] = Query(None),
    skip: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(Problem).filter(Problem.is_active == True)
    
    if difficulty:
        query = query.filter(Problem.difficulty == difficulty.lower())
    
    if topic:
        query = query.filter(Problem.topic == topic)
    
    total = query.count()
    problems = query.offset(skip).limit(limit).all()
    
    return ProblemListResponse(problems=problems, total=total)


@router.get("/{problem_id}", response_model=ProblemResponse)
def get_problem(
    problem_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    problem = db.query(Problem).filter(Problem.id == problem_id).first()
    
    if not problem or not problem.is_active:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Problem not found"
        )
    
    return problem


@router.post("/submit", response_model=SubmissionResponse)
def submit_solution(
    submission_data: SubmissionCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Verify problem exists
    problem = db.query(Problem).filter(Problem.id == submission_data.problem_id).first()
    if not problem:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Problem not found"
        )
    
    # TODO: Execute code in sandbox
    # For now, create a placeholder submission
    submission = Submission(
        user_id=current_user.id,
        problem_id=submission_data.problem_id,
        code=submission_data.code,
        language=submission_data.language,
        status="pending",
        attempts_count=1,
    )
    
    db.add(submission)
    db.commit()
    db.refresh(submission)
    
    return submission
