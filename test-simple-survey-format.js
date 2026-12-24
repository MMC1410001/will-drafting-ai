// Test to show the new simplified survey format
// This is what you'll get in your database now

const oldComplexFormat = {
  "submitted_at": "2025-11-04T05:43:06.609Z",
  "user_details": {
    "name": "Jyoti",
    "email": "user@example.com",
    "mobile": "+91 90000 00000"
  },
  "quiz_responses": [
    {
      "raw_answer": "family",
      "question_id": 1,
      "question_text": "Where are you in life right now?",
      "question_type": "single_choice",
      "selected_options": [{"label": "Managing kids & family", "value": "family"}]
    },
    {
      "raw_answer": "investing",
      "question_id": 2,
      "question_text": "Which of these sounds most like you financially?",
      "question_type": "single_choice",
      "selected_options": [{"label": "I invest in FDs, SIPs, insurance", "value": "investing"}]
    },
    {
      "raw_answer": ["parents"],
      "question_id": 3,
      "question_text": "Who depends on you most?",
      "question_type": "multiple_choice",
      "selected_options": [{"label": "Parents", "value": "parents"}]
    },
    {
      "raw_answer": "yes",
      "question_id": 4,
      "question_text": "Have you planned what happens to your assets someday?",
      "question_type": "single_choice",
      "selected_options": [{"label": "Yes", "value": "yes"}]
    }
  ],
  "submission_type": "consultation"
};

const newSimpleFormat = {
  "submission_type": "consultation",
  "user_details": {
    "name": "Jyoti",
    "email": "user@example.com",
    "mobile": "+91 90000 00000"
  },
  "responses": [
    {
      "question_id": 1,
      "question": "Where are you in life right now?",
      "answer": "Managing kids & family"
    },
    {
      "question_id": 2,
      "question": "Which of these sounds most like you financially?",
      "answer": "I invest in FDs, SIPs, insurance"
    },
    {
      "question_id": 3,
      "question": "Who depends on you most?",
      "answer": "Parents"
    },
    {
      "question_id": 4,
      "question": "Have you planned what happens to your assets someday?",
      "answer": "Yes"
    }
  ],
  "submitted_at": "2025-11-04T05:43:06.609Z"
};

console.log("🔴 OLD COMPLEX FORMAT:");
console.log(JSON.stringify(oldComplexFormat, null, 2));

console.log("\n✅ NEW SIMPLE FORMAT:");
console.log(JSON.stringify(newSimpleFormat, null, 2));

console.log("\n📊 COMPARISON:");
console.log("Old format size:", JSON.stringify(oldComplexFormat).length, "characters");
console.log("New format size:", JSON.stringify(newSimpleFormat).length, "characters");
console.log("Space saved:", Math.round((1 - JSON.stringify(newSimpleFormat).length / JSON.stringify(oldComplexFormat).length) * 100), "%");

console.log("\n📋 CSV ROW EXAMPLE:");
console.log("Question ID | Question | Answer");
console.log("-----------|----------|--------");
newSimpleFormat.responses.forEach(r => {
  console.log(`${r.question_id} | ${r.question} | ${r.answer}`);
});