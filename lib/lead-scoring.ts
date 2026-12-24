import type { Lead } from './types/database';

export interface LeadScoringCriteria {
  lifeStage: string;
  financeStage: string;
  dependents: string[];
  awareness: string;
  hasEmail: boolean;
  hasMobile: boolean;
  submissionType: 'guide' | 'consultation';
  timeSpent?: number;
  pageViews?: number;
}

export function calculateLeadScore(criteria: LeadScoringCriteria): number {
  let score = 0;

  // Life stage scoring (higher score for family/business stages)
  const lifeStageScores = {
    early_career: 20,
    married: 40,
    family: 60,
    independent: 50,
    retirement: 70
  };
  score += lifeStageScores[criteria.lifeStage as keyof typeof lifeStageScores] || 0;

  // Financial complexity scoring
  const financeScores = {
    saving: 10,
    investing: 30,
    property_owner: 50,
    business_owner: 70
  };
  score += financeScores[criteria.financeStage as keyof typeof financeScores] || 0;

  // Dependents scoring (more dependents = higher urgency)
  const dependentCount = criteria.dependents.filter(d => d !== 'none').length;
  score += dependentCount * 15;

  // Awareness level scoring
  const awarenessScores = {
    never: 10,
    not_yet: 30,
    considering: 50,
    yes: 20 // Lower because they may already have a will
  };
  score += awarenessScores[criteria.awareness as keyof typeof awarenessScores] || 0;

  // Contact info completeness
  if (criteria.hasEmail) score += 20;
  if (criteria.hasMobile) score += 15;

  // Intent level
  if (criteria.submissionType === 'consultation') score += 30;
  if (criteria.submissionType === 'guide') score += 10;

  // Engagement scoring
  if (criteria.timeSpent && criteria.timeSpent > 300) score += 10; // 5+ minutes
  if (criteria.pageViews && criteria.pageViews > 3) score += 5;

  return Math.min(score, 100); // Cap at 100
}

export function classifyLeadIntent(score: number, submissionType: string): 'low' | 'medium' | 'high' {
  if (submissionType === 'consultation') return 'high';
  if (score >= 70) return 'high';
  if (score >= 40) return 'medium';
  return 'low';
}

export function determineLeadSource(utmSource?: string, referrer?: string): 'organic' | 'paid' | 'referral' | 'direct' {
  if (utmSource) {
    if (utmSource.includes('google') || utmSource.includes('facebook') || utmSource.includes('linkedin')) {
      return 'paid';
    }
  }
  
  if (referrer) {
    if (referrer.includes('google.com') || referrer.includes('bing.com')) return 'organic';
    if (referrer.includes('facebook.com') || referrer.includes('linkedin.com')) return 'referral';
    return 'referral';
  }
  
  return 'direct';
}

export function getLifecycleStage(lead: Lead): 'visitor' | 'lead' | 'qualified' | 'customer' {
  if (!lead.email) return 'visitor';
  if (lead.lead_score && lead.lead_score >= 60) return 'qualified';
  if (lead.email) return 'lead';
  return 'visitor';
}