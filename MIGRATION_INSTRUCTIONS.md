# Survey JSON Storage Migration Instructions

## Current Status
✅ Survey submissions are working (basic data only)
⏳ JSON storage is temporarily disabled

## Steps to Enable Full JSON Storage:

### 1. Run Database Migration
Go to Supabase Dashboard → SQL Editor and run:

```sql
ALTER TABLE survey_submissions 
ADD COLUMN questions_and_answers JSONB;

CREATE INDEX idx_survey_submissions_questions_answers 
ON survey_submissions USING GIN (questions_and_answers);
```

### 2. Enable JSON Storage in Code
In `components/home-v2/ReadinessQuiz.tsx`, find the commented section around line 225 and:

1. **Uncomment the questionsAndAnswers creation code** (remove /* and */)
2. **Uncomment the questions_and_answers field** in surveyData object

Change this:
```typescript
// TODO: Add questions_and_answers after running the migration
// questions_and_answers: questionsAndAnswers,
```

To this:
```typescript
questions_and_answers: questionsAndAnswers,
```

### 3. Test Full Functionality
After both steps, your surveys will store:
- Basic survey data (life_stage, finance_stage, etc.)
- Complete Q&A data in JSON format with question text and answer labels

## What the JSON Will Contain:
- User details (name, email, mobile)
- Complete question text and selected answer labels
- Submission type (guide vs consultation)
- Timestamp and metadata

This will give you much richer data for analytics and reporting!