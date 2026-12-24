import { supabase } from './supabase';

// Simplified survey data structure - just the essentials
export interface SimpleQuizResponse {
  question_id: number;
  question: string;
  answer: string; // Simple string answer (labels joined with ", " for multiple choice)
}

export interface SimpleSurveyData {
  submission_type: 'guide' | 'consultation';
  user_details: {
    name: string;
    email: string;
    mobile: string;
  };
  responses: SimpleQuizResponse[];
  submitted_at: string;
}

// Convert complex survey data to simple format
export function convertToSimpleFormat(complexData: any): SimpleSurveyData {
  const responses: SimpleQuizResponse[] = complexData.quiz_responses.map((response: any) => ({
    question_id: response.question_id,
    question: response.question_text,
    answer: response.selected_options.map((opt: any) => opt.label).join(', ')
  }));

  return {
    submission_type: complexData.submission_type,
    user_details: complexData.user_details,
    responses: responses,
    submitted_at: complexData.submitted_at
  };
}

// Create simple survey data format for storage
export function createSimpleSurveyData(
  submissionType: 'guide' | 'consultation',
  userDetails: { name: string; email: string; mobile: string },
  answers: Record<number, string | string[]>,
  questions: Array<{ id: number; question: string; options: Array<{ label: string; value: string }> }>
): SimpleSurveyData {
  const responses: SimpleQuizResponse[] = questions.slice(0, 4).map((question) => {
    const answer = answers[question.id];
    let answerText = '';
    
    if (Array.isArray(answer)) {
      // Multiple choice - get labels for each selected value
      answerText = answer.map(value => {
        const option = question.options.find(opt => opt.value === value);
        return option?.label || value;
      }).join(', ');
    } else if (answer) {
      // Single choice - get label for selected value
      const option = question.options.find(opt => opt.value === answer);
      answerText = option?.label || answer;
    }

    return {
      question_id: question.id,
      question: question.question,
      answer: answerText
    };
  });

  return {
    submission_type: submissionType,
    user_details: userDetails,
    responses: responses,
    submitted_at: new Date().toISOString()
  };
}

// Get all survey submissions in simple format
export async function getAllSimpleSurveyData() {
  const { data, error } = await supabase
    .from('survey_submissions')
    .select(`
      id,
      lead_id,
      questions_and_answers,
      created_at,
      leads!inner(name, email, mobile)
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching survey data:', error);
    return null;
  }

  return data.map(submission => {
    const qaData = submission.questions_and_answers;
    if (qaData && typeof qaData === 'object') {
      return {
        id: submission.id,
        lead_id: submission.lead_id,
        created_at: submission.created_at,
        lead_info: submission.leads,
        survey_data: convertToSimpleFormat(qaData)
      };
    }
    return null;
  }).filter(Boolean);
}

// Export simple survey data to CSV
export function exportSimpleSurveyDataToCSV(surveyData: any[]) {
  const headers = [
    'Submission ID',
    'Lead ID',
    'Name',
    'Email',
    'Mobile',
    'Submission Type',
    'Q1 ID',
    'Q1 Question',
    'Q1 Answer',
    'Q2 ID', 
    'Q2 Question',
    'Q2 Answer',
    'Q3 ID',
    'Q3 Question', 
    'Q3 Answer',
    'Q4 ID',
    'Q4 Question',
    'Q4 Answer',
    'Submitted At'
  ];

  const rows = surveyData.map(submission => {
    const survey = submission.survey_data;
    const responses = survey.responses;
    
    // Create array with fixed positions for each question
    const row = [
      submission.id,
      submission.lead_id,
      survey.user_details.name,
      survey.user_details.email,
      survey.user_details.mobile,
      survey.submission_type
    ];

    // Add Q1-Q4 data (question ID, question text, answer)
    for (let i = 1; i <= 4; i++) {
      const response = responses.find((r: { question_id: number; }) => r.question_id === i);
      if (response) {
        row.push(response.question_id, response.question, response.answer);
      } else {
        row.push('', '', '');
      }
    }

    row.push(survey.submitted_at);
    return row;
  });

  const csvContent = [headers, ...rows]
    .map(row => row.map(field => `"${field}"`).join(','))
    .join('\n');

  return csvContent;
}

// Get simple analytics for a specific question
export async function getSimpleAnswerAnalytics(questionId: number) {
  const data = await getAllSimpleSurveyData();
  if (!data) return null;

  const answerCounts: Record<string, number> = {};
  
  data.forEach(submission => {
    if (!submission || !submission.survey_data || !Array.isArray(submission.survey_data.responses)) return;

    const response = submission.survey_data.responses.find((r: any) => r.question_id === questionId);
    if (response && response.answer) {
      answerCounts[response.answer] = (answerCounts[response.answer] || 0) + 1;
    }
  });

  return answerCounts;
}