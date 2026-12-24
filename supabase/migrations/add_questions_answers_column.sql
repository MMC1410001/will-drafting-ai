-- Add questions_and_answers JSON column to survey_submissions table
-- This will store the complete quiz data including questions, answers, and user details

ALTER TABLE survey_submissions 
ADD COLUMN questions_and_answers JSONB;

-- Add a comment to document the column
COMMENT ON COLUMN survey_submissions.questions_and_answers IS 'Complete quiz data including questions, selected answers with labels, user details, and submission metadata in JSON format';

-- Create an index on the JSONB column for better query performance
CREATE INDEX idx_survey_submissions_questions_answers ON survey_submissions USING GIN (questions_and_answers);

-- Example of the JSON structure that will be stored:
/*
{
  "submission_type": "guide" | "consultation",
  "user_details": {
    "name": "John Doe",
    "email": "john@example.com", 
    "mobile": "+91 90000 00000"
  },
  "quiz_responses": [
    {
      "question_id": 1,
      "question_text": "Where are you in life right now?",
      "question_type": "single_choice",
      "selected_options": [
        {
          "value": "married",
          "label": "Married / in a relationship"
        }
      ],
      "raw_answer": "married"
    },
    {
      "question_id": 3,
      "question_text": "Who depends on you most?",
      "question_type": "multiple_choice", 
      "selected_options": [
        {
          "value": "spouse",
          "label": "Spouse / Partner"
        },
        {
          "value": "children", 
          "label": "Children"
        }
      ],
      "raw_answer": ["spouse", "children"]
    }
  ],
  "submitted_at": "2025-01-03T10:30:00.000Z"
}
*/