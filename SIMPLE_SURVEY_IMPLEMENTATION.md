# Simple Survey Data Implementation

## 🎯 **Simplified Data Structure**

Instead of the complex nested structure, you'll get clean, simple data:

### **Before (Complex):**
```json
{
  "submitted_at": "2025-11-03T15:45:41.293Z",
  "user_details": {"name": "Jyoti", "email": "user@example.com", "mobile": "+91 90000 00000"},
  "quiz_responses": [
    {
      "raw_answer": "early_career",
      "question_id": 1,
      "question_text": "Where are you in life right now?",
      "question_type": "single_choice",
      "selected_options": [{"label": "Just starting my career", "value": "early_career"}]
    }
  ],
  "submission_type": "guide"
}
```

### **After (Simple):**
```json
{
  "submission_type": "guide",
  "user_details": {
    "name": "Jyoti",
    "email": "user@example.com", 
    "mobile": "+91 90000 00000"
  },
  "responses": [
    {
      "question_id": 1,
      "question": "Where are you in life right now?",
      "answer": "Just starting my career"
    },
    {
      "question_id": 2, 
      "question": "Which of these sounds most like you financially?",
      "answer": "I invest in FDs, SIPs, insurance"
    },
    {
      "question_id": 3,
      "question": "Who depends on you most?", 
      "answer": "Spouse / Partner"
    },
    {
      "question_id": 4,
      "question": "Have you planned what happens to your assets someday?",
      "answer": "Yes"
    }
  ],
  "submitted_at": "2025-11-03T15:45:41.293Z"
}
```

## 🔧 **How to Implement in ReadinessQuiz.tsx**

### **Step 1: Import the Simple Survey Function**
```javascript
import { createSimpleSurveyData } from '@/lib/simple-survey-analytics';
import { submitSurvey } from '@/lib/lead-tracking';
```

### **Step 2: Update Survey Submission Logic**
```javascript
const submitSurveyData = async (
  answersToSubmit: Record<number, string | string[]>,
  emailValue: string,
  nameValue: string, 
  mobileValue: string,
  submissionTypeValue: "guide" | "consultation"
) => {
  if (!lead) return;

  try {
    // Create simplified survey data
    const simpleSurveyData = createSimpleSurveyData(
      submissionTypeValue,
      {
        name: nameValue,
        email: emailValue,
        mobile: mobileValue
      },
      answersToSubmit,
      questions // Your existing questions array
    );

    // Prepare data for database (keeping existing structure for compatibility)
    const surveyData = {
      lead_id: lead.id,
      life_stage: answersToSubmit[1] as string,
      finance_stage: answersToSubmit[2] as string, 
      dependents: Array.isArray(answersToSubmit[3]) ? answersToSubmit[3] : [answersToSubmit[3]],
      awareness: answersToSubmit[4] as string,
      questions_and_answers: simpleSurveyData // ✅ Store simplified format
    };

    await submitSurvey(surveyData);
    console.log("✅ Simple survey data submitted:", simpleSurveyData);
    
  } catch (error) {
    console.error("❌ Error saving survey:", error);
  }
};
```

## 📊 **How to View Simple Data**

### **Option 1: Direct Database Query**
```sql
-- In Supabase SQL Editor
SELECT 
  id,
  lead_id,
  questions_and_answers->>'submission_type' as type,
  questions_and_answers->'user_details'->>'name' as name,
  questions_and_answers->'user_details'->>'email' as email,
  questions_and_answers->'responses' as answers,
  created_at
FROM survey_submissions 
ORDER BY created_at DESC;
```

### **Option 2: Using Analytics Functions**
```javascript
import { getAllSimpleSurveyData, exportSimpleSurveyDataToCSV } from '@/lib/simple-survey-analytics';

// Get all survey data in simple format
const surveys = await getAllSimpleSurveyData();
console.log(surveys);

// Export to CSV
const csvData = exportSimpleSurveyDataToCSV(surveys);
console.log(csvData);
```

## 📋 **CSV Export Example**

The simplified CSV will look like:
```csv
Submission ID,Lead ID,Name,Email,Mobile,Submission Type,Q1 ID,Q1 Question,Q1 Answer,Q2 ID,Q2 Question,Q2 Answer,Q3 ID,Q3 Question,Q3 Answer,Q4 ID,Q4 Question,Q4 Answer,Submitted At
"abc123","lead_456","Jyoti","user@example.com","+91 90000 00000","guide","1","Where are you in life right now?","Just starting my career","2","Which of these sounds most like you financially?","I invest in FDs, SIPs, insurance","3","Who depends on you most?","Spouse / Partner","4","Have you planned what happens to your assets someday?","Yes","2025-11-03T15:45:41.293Z"
```

## 🎯 **Benefits of Simple Format**

1. **Easy to Read** - Just question ID, question, and answer
2. **Easy to Export** - Clean CSV format
3. **Easy to Analyze** - Simple data structure
4. **Backward Compatible** - Still works with existing database
5. **Smaller Storage** - Less redundant data

## 🚀 **Next Steps**

1. Update your ReadinessQuiz component to use `createSimpleSurveyData()`
2. Test the submission to see the simplified format in your database
3. Use the analytics functions to export clean CSV data
4. Optionally create an admin panel to view the simple survey data

The simplified format gives you exactly what you need: question ID, question text, and the user's answer - nothing more, nothing less!