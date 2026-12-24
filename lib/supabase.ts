import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://api.example.com';
const supabaseAnonKey ='REDACTED';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface EarlyAccessSubmission {
  id?: string;
  name: string;
  email: string;
  age_bracket?: string;
  consent_given: boolean;
  created_at?: string;
  updated_at?: string;
}

export async function submitEarlyAccess(data: EarlyAccessSubmission) {
  const { data: result, error } = await supabase
    .from('early_access_submissions')
    .insert([
      {
        name: data.name,
        email: data.email,
        age_bracket: data.age_bracket || null,
        consent_given: data.consent_given,
      },
    ])
    .select()
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return result;
}

export interface QuizResult {
  id?: string;
  email?: string;
  status?: string;
  dependents?: string;
  assets?: string;
  executor?: string;
  digital_assets?: string;
  special_wishes?: string;
  residence?: string;
  customary?: string;
  readiness_score?: number;
  created_at?: string;
  updated_at?: string;
}


export async function submitQuizResult(data: QuizResult) {
  const { data: result, error } = await supabase
    .from('quiz_results')
    .insert([
      {
        email: data.email || null,
        status: data.status,
        dependents: data.dependents,
        assets: data.assets,
        executor: data.executor,
        digital_assets: data.digital_assets,
        special_wishes: data.special_wishes,
        residence: data.residence,
        customary: data.customary || null,
        readiness_score: data.readiness_score,
      },
    ])
    .select()
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return result;
}
