/*
  # Create quiz application schema

  1. New Tables
    - `quizzes`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `created_at` (timestamp)
    - `questions`
      - `id` (uuid, primary key)
      - `quiz_id` (uuid, foreign key)
      - `question_text` (text)
      - `question_order` (integer)
      - `created_at` (timestamp)
    - `options`
      - `id` (uuid, primary key)
      - `question_id` (uuid, foreign key)
      - `option_text` (text)
      - `is_correct` (boolean)
      - `option_order` (integer)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access to quiz data
*/

-- Create quizzes table
CREATE TABLE IF NOT EXISTS quizzes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Create questions table
CREATE TABLE IF NOT EXISTS questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quiz_id uuid REFERENCES quizzes(id) ON DELETE CASCADE,
  question_text text NOT NULL,
  question_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create options table
CREATE TABLE IF NOT EXISTS options (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id uuid REFERENCES questions(id) ON DELETE CASCADE,
  option_text text NOT NULL,
  is_correct boolean DEFAULT false,
  option_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE options ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Allow public read access to quizzes"
  ON quizzes FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public read access to questions"
  ON questions FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public read access to options"
  ON options FOR SELECT
  TO anon, authenticated
  USING (true);

-- Insert sample quiz data
INSERT INTO quizzes (id, title, description) VALUES 
('550e8400-e29b-41d4-a716-446655440000', 'JavaScript Fundamentals', 'Test your knowledge of JavaScript basics');

-- Insert sample questions
INSERT INTO questions (id, quiz_id, question_text, question_order) VALUES 
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440000', 'What is the correct way to declare a variable in JavaScript?', 1),
('550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440000', 'Which of the following is NOT a JavaScript data type?', 2),
('550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440000', 'What does the === operator do in JavaScript?', 3),
('550e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440000', 'Which method is used to add an element to the end of an array?', 4),
('550e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440000', 'What is the output of: console.log(typeof null)?', 5);

-- Insert sample options
-- Question 1 options
INSERT INTO options (question_id, option_text, is_correct, option_order) VALUES 
('550e8400-e29b-41d4-a716-446655440001', 'var myVar = 5;', true, 1),
('550e8400-e29b-41d4-a716-446655440001', 'variable myVar = 5;', false, 2),
('550e8400-e29b-41d4-a716-446655440001', 'v myVar = 5;', false, 3),
('550e8400-e29b-41d4-a716-446655440001', 'declare myVar = 5;', false, 4);

-- Question 2 options
INSERT INTO options (question_id, option_text, is_correct, option_order) VALUES 
('550e8400-e29b-41d4-a716-446655440002', 'string', false, 1),
('550e8400-e29b-41d4-a716-446655440002', 'boolean', false, 2),
('550e8400-e29b-41d4-a716-446655440002', 'float', true, 3),
('550e8400-e29b-41d4-a716-446655440002', 'undefined', false, 4);

-- Question 3 options
INSERT INTO options (question_id, option_text, is_correct, option_order) VALUES 
('550e8400-e29b-41d4-a716-446655440003', 'Assigns a value', false, 1),
('550e8400-e29b-41d4-a716-446655440003', 'Compares values and types', true, 2),
('550e8400-e29b-41d4-a716-446655440003', 'Compares only values', false, 3),
('550e8400-e29b-41d4-a716-446655440003', 'Creates a new variable', false, 4);

-- Question 4 options
INSERT INTO options (question_id, option_text, is_correct, option_order) VALUES 
('550e8400-e29b-41d4-a716-446655440004', 'append()', false, 1),
('550e8400-e29b-41d4-a716-446655440004', 'push()', true, 2),
('550e8400-e29b-41d4-a716-446655440004', 'add()', false, 3),
('550e8400-e29b-41d4-a716-446655440004', 'insert()', false, 4);

-- Question 5 options
INSERT INTO options (question_id, option_text, is_correct, option_order) VALUES 
('550e8400-e29b-41d4-a716-446655440005', 'null', false, 1),
('550e8400-e29b-41d4-a716-446655440005', 'object', true, 2),
('550e8400-e29b-41d4-a716-446655440005', 'undefined', false, 3),
('550e8400-e29b-41d4-a716-446655440005', 'boolean', false, 4);