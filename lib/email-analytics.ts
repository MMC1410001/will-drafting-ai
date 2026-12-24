import { supabase } from './supabase';

// Utility functions to query and analyze email send data

export interface EmailSendWithLead {
  id: string;
  lead_id: string;
  to_email: string;
  template: string;
  status: 'queued' | 'sent' | 'failed' | 'bounced' | 'delivered';
  meta: {
    subject?: string;
    recipient_name?: string;
    has_attachment?: boolean;
    email_type?: string;
    submission_type?: string; // guide or consultation
    sent_via?: string;
    error_message?: string;
    failed_at?: string;
  } | null;
  queued_at: string;
  sent_at: string | null;
  updated_at: string;
  leads?: {
    name: string | null;
    email: string | null;
    mobile: string | null;
  }[] | null;
}

// Get all email sends with lead information
export async function getAllEmailSends() {
  const { data, error } = await supabase
    .from('email_sends')
    .select(`
      id,
      lead_id,
      to_email,
      template,
      status,
      meta,
      queued_at,
      sent_at,
      updated_at,
      leads(name, email, mobile)
    `)
    .order('queued_at', { ascending: false });

  if (error) {
    console.error('Error fetching email sends:', error);
    return null;
  }

  return data as EmailSendWithLead[];
}

// Get email sends by status
export async function getEmailSendsByStatus(status: 'queued' | 'sent' | 'failed' | 'bounced' | 'delivered') {
  const { data, error } = await supabase
    .from('email_sends')
    .select(`
      id,
      lead_id,
      to_email,
      template,
      status,
      meta,
      queued_at,
      sent_at,
      updated_at,
      leads(name, email, mobile)
    `)
    .eq('status', status)
    .order('queued_at', { ascending: false });

  if (error) {
    console.error('Error fetching email sends by status:', error);
    return null;
  }

  return data as EmailSendWithLead[];
}

// Get email send statistics
export async function getEmailSendStats() {
  const { data, error } = await supabase
    .from('email_sends')
    .select('status');

  if (error) {
    console.error('Error fetching email send stats:', error);
    return null;
  }

  const stats = {
    total: data.length,
    sent: data.filter(item => item.status === 'sent').length,
    delivered: data.filter(item => item.status === 'delivered').length,
    failed: data.filter(item => item.status === 'failed').length,
    queued: data.filter(item => item.status === 'queued').length,
    bounced: data.filter(item => item.status === 'bounced').length,
  };

  return {
    ...stats,
    success_rate: stats.total > 0 ? (((stats.sent + stats.delivered) / stats.total) * 100).toFixed(2) : '0',
    failure_rate: stats.total > 0 ? (((stats.failed + stats.bounced) / stats.total) * 100).toFixed(2) : '0',
    bounce_rate: stats.total > 0 ? ((stats.bounced / stats.total) * 100).toFixed(2) : '0',
  };
}

// Get email sends for a specific lead
export async function getEmailSendsByLead(leadId: string) {
  const { data, error } = await supabase
    .from('email_sends')
    .select(`
      id,
      lead_id,
      to_email,
      template,
      status,
      meta,
      queued_at,
      sent_at,
      updated_at
    `)
    .eq('lead_id', leadId)
    .order('queued_at', { ascending: false });

  if (error) {
    console.error('Error fetching email sends for lead:', error);
    return null;
  }

  return data;
}

// Get failed email sends with error details
export async function getFailedEmailSends() {
  const { data, error } = await supabase
    .from('email_sends')
    .select(`
      id,
      lead_id,
      to_email,
      template,
      status,
      meta,
      queued_at,
      sent_at,
      updated_at,
      leads!inner(name, email, mobile)
    `)
    .eq('status', 'failed')
    .order('updated_at', { ascending: false });

  if (error) {
    console.error('Error fetching failed email sends:', error);
    return null;
  }

  return data as EmailSendWithLead[];
}

// Export email send data to CSV
export function exportEmailSendsToCSV(emailSends: EmailSendWithLead[]) {
  const headers = [
    'Email ID',
    'Lead ID',
    'Recipient Email',
    'Recipient Name',
    'Phone',
    'Template',
    'Status',
    'Subject',
    'Email Type',
    'Has Attachment',
    'Queued At',
    'Sent At',
    'Error Message'
  ];

  const rows = emailSends.map(email => [
    email.id,
    email.lead_id,
    email.to_email,
    email.meta?.recipient_name || email.leads?.[0]?.name || 'Unknown',
    email.leads?.[0]?.mobile || 'Not provided',
    email.template,
    email.status,
    email.meta?.subject || 'No subject',
    email.meta?.email_type || 'Unknown',
    email.meta?.has_attachment ? 'Yes' : 'No',
    email.queued_at,
    email.sent_at || 'Not sent',
    email.meta?.error_message || 'No error'
  ]);

  const csvContent = [headers, ...rows]
    .map(row => row.map(field => `"${field}"`).join(','))
    .join('\n');

  return csvContent;
}

// Check if email address exists and is valid
export async function validateEmailDelivery(email: string) {
  // This is a basic validation - you might want to integrate with a service like ZeroBounce
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValidFormat = emailRegex.test(email);
  
  // Check if we've had successful deliveries to this email before
  const { data: previousSends } = await supabase
    .from('email_sends')
    .select('status')
    .eq('to_email', email);

  const hasSuccessfulDeliveries = previousSends?.some(send => send.status === 'sent') || false;
  const hasFailures = previousSends?.some(send => send.status === 'failed') || false;

  return {
    email,
    is_valid_format: isValidFormat,
    has_successful_deliveries: hasSuccessfulDeliveries,
    has_failures: hasFailures,
    total_attempts: previousSends?.length || 0,
    recommendation: !isValidFormat 
      ? 'Invalid email format' 
      : hasFailures && !hasSuccessfulDeliveries 
        ? 'Email may not exist or be deliverable'
        : 'Email appears valid'
  };
}