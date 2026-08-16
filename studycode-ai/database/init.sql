-- StudyCode AI Database Schema
-- PostgreSQL 15+

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    avatar_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_login_at TIMESTAMP WITH TIME ZONE
);

-- User profiles
CREATE TABLE profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    bio TEXT,
    github_url VARCHAR(255),
    linkedin_url VARCHAR(255),
    school VARCHAR(255),
    major VARCHAR(255),
    graduation_year INTEGER,
    preferred_language VARCHAR(50) DEFAULT 'python',
    learning_mode VARCHAR(50) DEFAULT 'learn', -- learn, practice, challenge
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Problems table
CREATE TABLE problems (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT NOT NULL,
    difficulty VARCHAR(50) NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
    topic VARCHAR(100),
    subtopic VARCHAR(100),
    tags TEXT[], -- Array of tags
    input_format TEXT,
    output_format TEXT,
    constraints TEXT,
    examples JSONB NOT NULL, -- [{input: "...", output: "...", explanation: "..."}]
    expected_time_complexity VARCHAR(100),
    expected_space_complexity VARCHAR(100),
    starter_code JSONB NOT NULL, -- {python: "...", cpp: "...", java: "..."}
    is_active BOOLEAN DEFAULT TRUE,
    is_premium BOOLEAN DEFAULT FALSE,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Problem test cases
CREATE TABLE problem_tests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    problem_id UUID REFERENCES problems(id) ON DELETE CASCADE,
    input TEXT NOT NULL,
    expected_output TEXT NOT NULL,
    is_hidden BOOLEAN DEFAULT FALSE,
    is_sample BOOLEAN DEFAULT FALSE,
    points INTEGER DEFAULT 1,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Problem hints (Hint Ladder)
CREATE TABLE problem_hints (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    problem_id UUID REFERENCES problems(id) ON DELETE CASCADE,
    hint_level INTEGER NOT NULL CHECK (hint_level BETWEEN 1 AND 5),
    hint_text TEXT NOT NULL,
    hint_type VARCHAR(50) DEFAULT 'conceptual', -- conceptual, directional, pseudocode
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Submissions
CREATE TABLE submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    problem_id UUID REFERENCES problems(id) ON DELETE CASCADE,
    code TEXT NOT NULL,
    language VARCHAR(50) NOT NULL,
    status VARCHAR(50) NOT NULL, -- accepted, wrong_answer, runtime_error, time_limit_exceeded, compilation_error
    execution_time_ms INTEGER,
    memory_usage_mb INTEGER,
    test_results JSONB, -- {total: 10, passed: 8, failed: 2, details: [...]}
    is_correct BOOLEAN DEFAULT FALSE,
    attempts_count INTEGER DEFAULT 1,
    hints_used INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Submission test results (detailed)
CREATE TABLE submission_tests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    submission_id UUID REFERENCES submissions(id) ON DELETE CASCADE,
    test_id UUID REFERENCES problem_tests(id),
    status VARCHAR(50) NOT NULL,
    actual_output TEXT,
    expected_output TEXT,
    execution_time_ms INTEGER,
    memory_usage_mb INTEGER,
    error_message TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Learning sessions
CREATE TABLE learning_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    problem_id UUID REFERENCES problems(id),
    session_type VARCHAR(50) NOT NULL, -- practice, assessment, challenge
    started_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP WITH TIME ZONE,
    total_time_seconds INTEGER,
    hints_requested INTEGER DEFAULT 0,
    attempts_count INTEGER DEFAULT 0,
    final_status VARCHAR(50),
    understanding_score DECIMAL(5,2), -- 0-100
    independence_score DECIMAL(5,2) -- 0-100
);

-- Knowledge nodes (for knowledge map)
CREATE TABLE knowledge_nodes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL, -- algorithms, data_structures, language, concepts
    parent_id UUID REFERENCES knowledge_nodes(id),
    description TEXT,
    prerequisites UUID[], -- Array of prerequisite node IDs
    related_problems UUID[],
    order_index INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- User knowledge tracking
CREATE TABLE user_knowledge (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    node_id UUID REFERENCES knowledge_nodes(id),
    mastery_score DECIMAL(5,2) DEFAULT 0, -- 0-100
    problems_solved INTEGER DEFAULT 0,
    last_practiced_at TIMESTAMP WITH TIME ZONE,
    strength_level VARCHAR(50) DEFAULT 'novice', -- novice, developing, proficient, expert
    UNIQUE(user_id, node_id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Mistakes tracking
CREATE TABLE mistakes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    mistake_type VARCHAR(100) NOT NULL, -- off_by_one, loop_boundary, missing_edge_case, etc.
    description TEXT,
    problem_id UUID REFERENCES problems(id),
    submission_id UUID REFERENCES submissions(id),
    code_snippet TEXT,
    error_message TEXT,
    occurrence_count INTEGER DEFAULT 1,
    last_occurrence_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    is_resolved BOOLEAN DEFAULT FALSE,
    resolved_at TIMESTAMP WITH TIME ZONE,
    recommended_practice UUID[], -- Array of problem IDs
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- AI interactions
CREATE TABLE ai_interactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    problem_id UUID REFERENCES problems(id),
    interaction_type VARCHAR(50) NOT NULL, -- hint, debug, explain, understanding, recommendation
    request_text TEXT,
    response_text TEXT,
    context JSONB, -- {code, test_results, previous_hints, etc.}
    tokens_used INTEGER,
    agent_type VARCHAR(50), -- tutor, debugger, examiner, recommendation, analyst
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Understanding check questions
CREATE TABLE understanding_questions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    problem_id UUID REFERENCES problems(id) ON DELETE CASCADE,
    question_text TEXT NOT NULL,
    question_type VARCHAR(50) NOT NULL, -- conceptual, complexity, edge_case, optimization
    expected_answer TEXT,
    points INTEGER DEFAULT 1,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- User answers to understanding questions
CREATE TABLE user_answers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    question_id UUID REFERENCES understanding_questions(id),
    submission_id UUID REFERENCES submissions(id),
    answer_text TEXT NOT NULL,
    score DECIMAL(5,2), -- 0-100
    ai_feedback TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Streaks and achievements
CREATE TABLE user_streaks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    current_streak INTEGER DEFAULT 0,
    longest_streak INTEGER DEFAULT 0,
    last_activity_date DATE,
    streak_freeze_count INTEGER DEFAULT 0,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_problems_difficulty ON problems(difficulty);
CREATE INDEX idx_problems_topic ON problems(topic);
CREATE INDEX idx_submissions_user_id ON submissions(user_id);
CREATE INDEX idx_submissions_problem_id ON submissions(problem_id);
CREATE INDEX idx_user_knowledge_user_id ON user_knowledge(user_id);
CREATE INDEX idx_mistakes_user_id ON mistakes(user_id);
CREATE INDEX idx_mistakes_type ON mistakes(mistake_type);
CREATE INDEX idx_learning_sessions_user_id ON learning_sessions(user_id);

-- Updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at triggers
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_problems_updated_at BEFORE UPDATE ON problems
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_knowledge_updated_at BEFORE UPDATE ON user_knowledge
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_streaks_updated_at BEFORE UPDATE ON user_streaks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample knowledge nodes
INSERT INTO knowledge_nodes (name, category, description, order_index) VALUES
('Programming Basics', 'concepts', 'Variables, data types, operators, control flow', 1),
('Functions', 'concepts', 'Function definition, parameters, return values', 2),
('Arrays', 'data_structures', 'One-dimensional and multi-dimensional arrays', 3),
('Strings', 'data_structures', 'String manipulation and operations', 4),
('Recursion', 'algorithms', 'Recursive functions and base cases', 5),
('Sorting', 'algorithms', 'Bubble sort, selection sort, merge sort, quick sort', 6),
('Searching', 'algorithms', 'Linear search, binary search', 7),
('Stack', 'data_structures', 'LIFO data structure', 8),
('Queue', 'data_structures', 'FIFO data structure', 9),
('Linked List', 'data_structures', 'Singly and doubly linked lists', 10),
('Tree', 'data_structures', 'Binary trees, BST, traversals', 11),
('Graph', 'data_structures', 'Graph representations and algorithms', 12),
('Dynamic Programming', 'algorithms', 'Memoization and tabulation', 13),
('Two Pointers', 'algorithms', 'Two pointer technique', 14),
('Sliding Window', 'algorithms', 'Sliding window technique', 15),
('Python', 'language', 'Python programming language', 16),
('C++', 'language', 'C++ programming language', 17),
('Java', 'language', 'Java programming language', 18);
