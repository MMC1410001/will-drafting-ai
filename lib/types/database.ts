export interface Profile {
  id: string;
  auth_user_id: string | null;
  email: string;
  created_at: string;
}

export interface Lead {
  id: string;
  anonymous_id: string;
  email: string | null;
  name: string | null;
  mobile: string | null;
  service: string | null;
  consent_at: string | null;
  ga_client_id: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  referrer: string | null;
  first_seen_at: string;
  last_seen_at: string;
  profile_id: string | null;
  // Enhanced lead scoring and classification
  lead_score?: number;
  intent_level?: 'low' | 'medium' | 'high';
  lead_source?: 'organic' | 'paid' | 'referral' | 'direct';
  lifecycle_stage?: 'visitor' | 'lead' | 'qualified' | 'customer';
  last_activity?: string;
  quiz_completion_rate?: number;
}

export interface SurveySubmission {
  id: string;
  lead_id: string;
  life_stage: string;
  finance_stage: string;
  dependents: string[];
  awareness: string;
  questions_and_answers: Record<string, any> | null; // New JSON column
  created_at: string;
}

export interface EmailSend {
  id: string;
  lead_id: string;
  to_email: string;
  template: string;
  status: 'queued' | 'sent' | 'failed' | 'bounced';
  meta: Record<string, any> | null;
  queued_at: string;
  sent_at: string | null;
  updated_at: string;
}

export interface Event {
  id: string;
  lead_id: string;
  name: string;
  properties: Record<string, any> | null;
  occurred_at: string;
}

export interface LeadCreateInput {
  anonymous_id: string;
  email?: string;
  name?: string;
  mobile?: string;
  service?: string;
  consent_version?: string;
  consent_at?: string;
  ga_client_id?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  referrer?: string;
}

export interface SurveySubmissionCreateInput {
  lead_id: string;
  life_stage: string;
  finance_stage: string;
  dependents: string[];
  awareness: string;
  questions_and_answers?: Record<string, any>; // New optional JSON field
}

export interface EventCreateInput {
  lead_id: string;
  name: string;
  properties?: Record<string, any>;
}

export interface Consultation {
  id: string;
  lead_id: string;
  email: string;
  phone: string;
  name: string | null;
  status: 'requested' | 'scheduled' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high';
  requested_at: string;
  scheduled_at: string | null;
  completed_at: string | null;
  notes: string | null;
  assigned_to: string | null;
  created_at: string;
  updated_at: string;
}

export interface ConsultationCreateInput {
  lead_id: string;
  email: string;
  phone: string;
  name?: string;
  priority?: 'low' | 'medium' | 'high';
  notes?: string;
}
