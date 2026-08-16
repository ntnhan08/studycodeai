from sqlalchemy import create_engine, Column, String, Boolean, DateTime, Integer, Text, ForeignKey, DECIMAL
from sqlalchemy.orm import sessionmaker, declarative_base, relationship
from sqlalchemy.dialects.postgresql import UUID, JSONB, ARRAY, TIMESTAMP
from datetime import datetime
import uuid

engine = create_engine(
    "postgresql://studycode:password@localhost:5432/studycode_ai",
    echo=True
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def generate_uuid():
    return str(uuid.uuid4())


class User(Base):
    __tablename__ = "users"

    id = Column(UUID(as_uuid=True), primary_key=True, default=generate_uuid)
    email = Column(String(255), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=False)
    full_name = Column(String(255))
    avatar_url = Column(Text)
    is_active = Column(Boolean, default=True)
    is_verified = Column(Boolean, default=False)
    created_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow)
    updated_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)
    last_login_at = Column(TIMESTAMP(timezone=True))

    profile = relationship("Profile", back_populates="user", uselist=False)
    submissions = relationship("Submission", back_populates="user")
    learning_sessions = relationship("LearningSession", back_populates="user")
    mistakes = relationship("Mistake", back_populates="user")


class Profile(Base):
    __tablename__ = "profiles"

    id = Column(UUID(as_uuid=True), primary_key=True, default=generate_uuid)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), unique=True)
    bio = Column(Text)
    github_url = Column(String(255))
    linkedin_url = Column(String(255))
    school = Column(String(255))
    major = Column(String(255))
    graduation_year = Column(Integer)
    preferred_language = Column(String(50), default="python")
    learning_mode = Column(String(50), default="learn")
    created_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow)
    updated_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)

    user = relationship("User", back_populates="profile")


class Problem(Base):
    __tablename__ = "problems"

    id = Column(UUID(as_uuid=True), primary_key=True, default=generate_uuid)
    title = Column(String(255), nullable=False)
    slug = Column(String(255), unique=True, nullable=False)
    description = Column(Text, nullable=False)
    difficulty = Column(String(50), nullable=False)
    topic = Column(String(100))
    subtopic = Column(String(100))
    tags = Column(ARRAY(String))
    input_format = Column(Text)
    output_format = Column(Text)
    constraints = Column(Text)
    examples = Column(JSONB, nullable=False)
    expected_time_complexity = Column(String(100))
    expected_space_complexity = Column(String(100))
    starter_code = Column(JSONB, nullable=False)
    is_active = Column(Boolean, default=True)
    is_premium = Column(Boolean, default=False)
    order_index = Column(Integer, default=0)
    created_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow)
    updated_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)

    tests = relationship("ProblemTest", back_populates="problem")
    hints = relationship("ProblemHint", back_populates="problem")
    submissions = relationship("Submission", back_populates="problem")


class ProblemTest(Base):
    __tablename__ = "problem_tests"

    id = Column(UUID(as_uuid=True), primary_key=True, default=generate_uuid)
    problem_id = Column(UUID(as_uuid=True), ForeignKey("problems.id", ondelete="CASCADE"))
    input = Column(Text, nullable=False)
    expected_output = Column(Text, nullable=False)
    is_hidden = Column(Boolean, default=False)
    is_sample = Column(Boolean, default=False)
    points = Column(Integer, default=1)
    order_index = Column(Integer, default=0)
    created_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow)

    problem = relationship("Problem", back_populates="tests")


class ProblemHint(Base):
    __tablename__ = "problem_hints"

    id = Column(UUID(as_uuid=True), primary_key=True, default=generate_uuid)
    problem_id = Column(UUID(as_uuid=True), ForeignKey("problems.id", ondelete="CASCADE"))
    hint_level = Column(Integer, nullable=False)
    hint_text = Column(Text, nullable=False)
    hint_type = Column(String(50), default="conceptual")
    created_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow)

    problem = relationship("Problem", back_populates="hints")


class Submission(Base):
    __tablename__ = "submissions"

    id = Column(UUID(as_uuid=True), primary_key=True, default=generate_uuid)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), index=True)
    problem_id = Column(UUID(as_uuid=True), ForeignKey("problems.id", ondelete="CASCADE"), index=True)
    code = Column(Text, nullable=False)
    language = Column(String(50), nullable=False)
    status = Column(String(50), nullable=False)
    execution_time_ms = Column(Integer)
    memory_usage_mb = Column(Integer)
    test_results = Column(JSONB)
    is_correct = Column(Boolean, default=False)
    attempts_count = Column(Integer, default=1)
    hints_used = Column(Integer, default=0)
    created_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow)

    user = relationship("User", back_populates="submissions")
    problem = relationship("Problem", back_populates="submissions")
    test_details = relationship("SubmissionTest", back_populates="submission")


class SubmissionTest(Base):
    __tablename__ = "submission_tests"

    id = Column(UUID(as_uuid=True), primary_key=True, default=generate_uuid)
    submission_id = Column(UUID(as_uuid=True), ForeignKey("submissions.id", ondelete="CASCADE"))
    test_id = Column(UUID(as_uuid=True), ForeignKey("problem_tests.id"))
    status = Column(String(50), nullable=False)
    actual_output = Column(Text)
    expected_output = Column(Text)
    execution_time_ms = Column(Integer)
    memory_usage_mb = Column(Integer)
    error_message = Column(Text)
    created_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow)

    submission = relationship("Submission", back_populates="test_details")


class LearningSession(Base):
    __tablename__ = "learning_sessions"

    id = Column(UUID(as_uuid=True), primary_key=True, default=generate_uuid)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), index=True)
    problem_id = Column(UUID(as_uuid=True), ForeignKey("problems.id"))
    session_type = Column(String(50), nullable=False)
    started_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow)
    completed_at = Column(TIMESTAMP(timezone=True))
    total_time_seconds = Column(Integer)
    hints_requested = Column(Integer, default=0)
    attempts_count = Column(Integer, default=0)
    final_status = Column(String(50))
    understanding_score = Column(DECIMAL(5, 2))
    independence_score = Column(DECIMAL(5, 2))

    user = relationship("User", back_populates="learning_sessions")


class KnowledgeNode(Base):
    __tablename__ = "knowledge_nodes"

    id = Column(UUID(as_uuid=True), primary_key=True, default=generate_uuid)
    name = Column(String(255), nullable=False)
    category = Column(String(100), nullable=False)
    parent_id = Column(UUID(as_uuid=True), ForeignKey("knowledge_nodes.id"))
    description = Column(Text)
    prerequisites = Column(ARRAY(UUID(as_uuid=True)))
    related_problems = Column(ARRAY(UUID(as_uuid=True)))
    order_index = Column(Integer, default=0)
    is_active = Column(Boolean, default=True)
    created_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow)


class UserKnowledge(Base):
    __tablename__ = "user_knowledge"

    id = Column(UUID(as_uuid=True), primary_key=True, default=generate_uuid)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), index=True)
    node_id = Column(UUID(as_uuid=True), ForeignKey("knowledge_nodes.id"))
    mastery_score = Column(DECIMAL(5, 2), default=0)
    problems_solved = Column(Integer, default=0)
    last_practiced_at = Column(TIMESTAMP(timezone=True))
    strength_level = Column(String(50), default="novice")
    created_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow)
    updated_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)


class Mistake(Base):
    __tablename__ = "mistakes"

    id = Column(UUID(as_uuid=True), primary_key=True, default=generate_uuid)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), index=True)
    mistake_type = Column(String(100), nullable=False, index=True)
    description = Column(Text)
    problem_id = Column(UUID(as_uuid=True), ForeignKey("problems.id"))
    submission_id = Column(UUID(as_uuid=True), ForeignKey("submissions.id"))
    code_snippet = Column(Text)
    error_message = Column(Text)
    occurrence_count = Column(Integer, default=1)
    last_occurrence_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow)
    is_resolved = Column(Boolean, default=False)
    resolved_at = Column(TIMESTAMP(timezone=True))
    recommended_practice = Column(ARRAY(UUID(as_uuid=True)))
    created_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow)

    user = relationship("User", back_populates="mistakes")


class AIInteraction(Base):
    __tablename__ = "ai_interactions"

    id = Column(UUID(as_uuid=True), primary_key=True, default=generate_uuid)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"))
    problem_id = Column(UUID(as_uuid=True), ForeignKey("problems.id"))
    interaction_type = Column(String(50), nullable=False)
    request_text = Column(Text)
    response_text = Column(Text)
    context = Column(JSONB)
    tokens_used = Column(Integer)
    agent_type = Column(String(50))
    created_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow)


class UnderstandingQuestion(Base):
    __tablename__ = "understanding_questions"

    id = Column(UUID(as_uuid=True), primary_key=True, default=generate_uuid)
    problem_id = Column(UUID(as_uuid=True), ForeignKey("problems.id", ondelete="CASCADE"))
    question_text = Column(Text, nullable=False)
    question_type = Column(String(50), nullable=False)
    expected_answer = Column(Text)
    points = Column(Integer, default=1)
    order_index = Column(Integer, default=0)
    created_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow)


class UserAnswer(Base):
    __tablename__ = "user_answers"

    id = Column(UUID(as_uuid=True), primary_key=True, default=generate_uuid)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"))
    question_id = Column(UUID(as_uuid=True), ForeignKey("understanding_questions.id"))
    submission_id = Column(UUID(as_uuid=True), ForeignKey("submissions.id"))
    answer_text = Column(Text, nullable=False)
    score = Column(DECIMAL(5, 2))
    ai_feedback = Column(Text)
    created_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow)


class UserStreak(Base):
    __tablename__ = "user_streaks"

    id = Column(UUID(as_uuid=True), primary_key=True, default=generate_uuid)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), unique=True)
    current_streak = Column(Integer, default=0)
    longest_streak = Column(Integer, default=0)
    last_activity_date = Column(DateTime)
    streak_freeze_count = Column(Integer, default=0)
    updated_at = Column(TIMESTAMP(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)
