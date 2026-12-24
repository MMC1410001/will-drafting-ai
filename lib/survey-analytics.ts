import { supabase } from './supabase';

// Utility functions to query and analyze survey data from the JSON column

export interface QuizResponse {
  question_id: number;
  question_text: string;
  question_type: 'single_choice' | 'multiple_choice';
  selected_options: Array<{
    value: string;
    label: string;
  }>;
  raw_answer: string | string[];
}

export interface SurveyAnalytics {
  submission_type: 'guide' | 'consultation';
  user_details: {
    name: string;
    email: string;
    mobile: string;
  };
  quiz_responses: QuizResponse[];
  submitted_at: string;
}

// Get all survey submissions with full Q&A data
export async function getAllSurveyData() {
  const { data, error } = await supabase
    .from('survey_submissions')
    .select(`
      id,
      lead_id,
      life_stage,
      finance_stage,
      dependents,
      awareness,
      questions_and_answers,
      created_at,
      leads!inner(name, email, mobile)
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching survey data:', error);
    return null;
  }

  return data;
}

// Get survey data for a specific lead
export async function getSurveyDataByLead(leadId: string) {
  const { data, error } = await supabase
    .from('survey_submissions')
    .select(`
      id,
      lead_id,
      life_stage,
      finance_stage,
      dependents,
      awareness,
      questions_and_answers,
      created_at
    `)
    .eq('lead_id', leadId)
    .single();

  if (error) {
    console.error('Error fetching survey data for lead:', error);
    return null;
  }

  return data;
}

// Analyze answer patterns for a specific question
export async function getAnswerAnalytics(questionId: number) {
  const { data, error } = await supabase
    .from('survey_submissions')
    .select('questions_and_answers')
    .not('questions_and_answers', 'is', null);

  if (error) {
    console.error('Error fetching answer analytics:', error);
    return null;
  }

  const answerCounts: Record<string, number> = {};
  
  data.forEach(submission => {
    const qaData = submission.questions_and_answers as SurveyAnalytics;
    if (qaData?.quiz_responses) {
      const response = qaData.quiz_responses.find(r => r.question_id === questionId);
      if (response) {
        response.selected_options.forEach(option => {
          answerCounts[option.label] = (answerCounts[option.label] || 0) + 1;
        });
      }
    }
  });

  return answerCounts;
}

// Get submissions by submission type (guide vs consultation)
export async function getSubmissionsByType(type: 'guide' | 'consultation') {
  const { data, error } = await supabase
    .from('survey_submissions')
    .select(`
      id,
      lead_id,
      questions_and_answers,
      created_at,
      leads!inner(name, email, mobile)
    `)
    .not('questions_and_answers', 'is', null);

  if (error) {
    console.error('Error fetching submissions by type:', error);
    return null;
  }

  return data.filter(submission => {
    const qaData = submission.questions_and_answers as SurveyAnalytics;
    return qaData?.submission_type === type;
  });
}

// Export survey data to CSV format
export function exportSurveyDataToCSV(surveyData: any[]) {
  const headers = [
    'Submission ID',
    'Lead ID', 
    'Name',
    'Email',
    'Mobile',
    'Submission Type',
    'Life Stage',
    'Finance Stage', 
    'Dependents',
    'Awareness',
    'Q1: Life Stage Answer',
    'Q2: Finance Answer',
    'Q3: Dependents Answer',
    'Q4: Awareness Answer',
    'Submitted At'
  ];

  const rows = surveyData.map(submission => {
    const qaData = submission.questions_and_answers as SurveyAnalytics;
    const responses = qaData?.quiz_responses || [];
    
    return [
      submission.id,
      submission.lead_id,
      qaData?.user_details?.name || '',
      qaData?.user_details?.email || '',
      qaData?.user_details?.mobile || '',
      qaData?.submission_type || '',
      submission.life_stage,
      submission.finance_stage,
      submission.dependents.join(', '),
      submission.awareness,
      responses.find(r => r.question_id === 1)?.selected_options.map(o => o.label).join(', ') || '',
      responses.find(r => r.question_id === 2)?.selected_options.map(o => o.label).join(', ') || '',
      responses.find(r => r.question_id === 3)?.selected_options.map(o => o.label).join(', ') || '',
      responses.find(r => r.question_id === 4)?.selected_options.map(o => o.label).join(', ') || '',
      qaData?.submitted_at || submission.created_at
    ];
  });

  const csvContent = [headers, ...rows]
    .map(row => row.map(field => `"${field}"`).join(','))
    .join('\n');

  return csvContent;
}