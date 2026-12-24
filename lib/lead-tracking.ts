import { supabase } from './supabase';
import type {
  Lead,
  LeadCreateInput,
  SurveySubmissionCreateInput,
  EventCreateInput,
} from './types/database';

const ANONYMOUS_ID_KEY = 'willcraft_anonymous_id';

export function getAnonymousId(): string {
  if (typeof window === 'undefined') {
    return '';
  }

  let anonymousId = localStorage.getItem(ANONYMOUS_ID_KEY);

  if (!anonymousId) {
    anonymousId = `anon_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
    localStorage.setItem(ANONYMOUS_ID_KEY, anonymousId);
  }

  return anonymousId;
}

export function getUTMParams(): Partial<LeadCreateInput> {
  if (typeof window === 'undefined') {
    return {};
  }

  const urlParams = new URLSearchParams(window.location.search);

  return {
    utm_source: urlParams.get('utm_source') || undefined,
    utm_medium: urlParams.get('utm_medium') || undefined,
    utm_campaign: urlParams.get('utm_campaign') || undefined,
    utm_term: urlParams.get('utm_term') || undefined,
    utm_content: urlParams.get('utm_content') || undefined,
  };
}

export function getGAClientId(): string | undefined {
  if (typeof window === 'undefined') {
    return undefined;
  }

  try {
    const gaCookie = document.cookie
      .split('; ')
      .find(row => row.startsWith('_ga='));

    if (gaCookie) {
      const parts = gaCookie.split('.');
      if (parts.length >= 4) {
        return `${parts[2]}.${parts[3]}`;
      }
    }
  } catch (error) {
    console.error('Error getting GA client ID:', error);
  }

  return undefined;
}

export async function getOrCreateLead(): Promise<Lead | null> {
  const anonymousId = getAnonymousId();
  console.log('🔍 Getting or creating lead:', { anonymousId });

  if (!anonymousId) {
    console.error('❌ Could not generate anonymous ID');
    return null;
  }

  // First, try to find existing lead
  const { data: existingLead, error: fetchError } = await supabase
    .from('leads')
    .select('*')
    .eq('anonymous_id', anonymousId)
    .maybeSingle();

  if (fetchError) {
    console.error('❌ Error fetching lead:', fetchError);
    return null;
  }

  if (existingLead) {
    console.log('✅ Found existing lead:', existingLead.id);
    // Update last seen timestamp
    await supabase
      .from('leads')
      .update({ last_seen_at: new Date().toISOString() })
      .eq('id', existingLead.id);

    return existingLead as Lead;
  }

  // If no existing lead found, try to create a new one
  return await createNewLead(anonymousId);
}

async function createNewLead(anonymousId: string): Promise<Lead | null> {

  const utmParams = getUTMParams();
  const gaClientId = getGAClientId();
  const referrer = typeof window !== 'undefined' ? document.referrer : undefined;

  const leadData: LeadCreateInput = {
    anonymous_id: anonymousId,
    ga_client_id: gaClientId,
    referrer: referrer || undefined,
    ...utmParams,
  };

  console.log('📝 Creating new lead:', leadData);
  
  // Use upsert to handle conflicts gracefully
  const { data: newLead, error: createError } = await supabase
    .from('leads')
    .upsert(leadData, { 
      onConflict: 'anonymous_id',
      ignoreDuplicates: false 
    })
    .select()
    .single();

  if (createError) {
    console.error('❌ Error creating/upserting lead:', createError);
    
    // If upsert fails, try one more time to fetch existing lead
    console.log('🔄 Upsert failed, trying to fetch existing lead...');
    const { data: fallbackLead, error: fallbackError } = await supabase
      .from('leads')
      .select('*')
      .eq('anonymous_id', anonymousId)
      .maybeSingle();
    
    if (!fallbackError && fallbackLead) {
      console.log('✅ Found fallback lead:', fallbackLead.id);
      return fallbackLead as Lead;
    }
    
    console.error('❌ Complete failure to get/create lead');
    return null;
  }

  console.log('✅ Lead created/updated:', newLead.id);
  return newLead as Lead;
}

export async function updateLeadEmail(
  leadId: string,
  email: string,
  mobileValue: string,
  nameValue: string,
  service: string,
  quizAnswers?: Record<number, string | string[]>
): Promise<boolean> {
  console.log('📧 Updating lead email:', { leadId, email, service });

  // Calculate lead score if quiz answers provided
  let leadScore: number | undefined;
  let intentLevel: 'low' | 'medium' | 'high' | undefined;
  // let leadSource: 'organic' | 'paid' | 'referral' | 'direct' | undefined;

  if (quizAnswers) {
    const { calculateLeadScore, classifyLeadIntent, determineLeadSource } = await import('./lead-scoring');

    const scoringCriteria = {
      lifeStage: quizAnswers[1] as string,
      financeStage: quizAnswers[2] as string,
      dependents: Array.isArray(quizAnswers[3]) ? quizAnswers[3] : [quizAnswers[3] as string],
      awareness: quizAnswers[4] as string,
      hasEmail: Boolean(email),
      hasMobile: Boolean(mobileValue),
      submissionType: service as 'guide' | 'consultation'
    };

    leadScore = calculateLeadScore(scoringCriteria);
    intentLevel = classifyLeadIntent(leadScore, scoringCriteria.submissionType);
  }

  const { error } = await supabase
    .from('leads')
    .update({
      email,
      mobile: mobileValue,
      name: nameValue,
      service: service,
      ...(leadScore && { lead_score: leadScore }),
      ...(intentLevel && { intent_level: intentLevel }),
    })
    .eq('id', leadId);

  if (error) {
    console.error('❌ Error updating lead email:', error);
    return false;
  }

  console.log('✅ Lead email updated with scoring:', { leadScore, intentLevel });
  return true;
}

export async function submitSurvey(data: SurveySubmissionCreateInput): Promise<boolean> {
  console.log('📤 Submitting survey data to Supabase:', {
    table: 'survey_submissions',
    data,
    timestamp: new Date().toISOString(),
  });

  const { data: result, error } = await supabase
    .from('survey_submissions')
    .insert(data)
    .select();

  if (error) {
    console.error('❌ Error submitting survey:', {
      message: error.message,
      code: error.code,
      details: error.details,
      fullError: error,
    });
    return false;
  }

  console.log('✅ Survey submitted successfully:', result);
  return true;
}



export async function queueEmail(leadId: string, toEmail: string, template: string): Promise<boolean> {
  console.log('📬 Queueing email:', { leadId, toEmail, template });
  
  const { error } = await supabase
    .from('email_sends')
    .insert({
      lead_id: leadId,
      to_email: toEmail,
      template,
      status: 'queued',
    });

  if (error) {
    console.error('❌ Error queueing email:', error);
    return false;
  }

  console.log('✅ Email queued');
  return true;
}
