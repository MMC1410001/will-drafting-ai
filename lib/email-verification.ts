// Email verification utilities
// You can integrate with services like ZeroBounce, Hunter.io, or EmailListVerify

export interface EmailVerificationResult {
  email: string;
  isValid: boolean;
  isDeliverable: boolean;
  reason?: string;
  confidence: 'high' | 'medium' | 'low';
}

// Basic email validation (already implemented in sendmail)
export function validateEmailFormat(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Check against common disposable email providers
export function isDisposableEmail(email: string): boolean {
  const disposableDomains = [
    '10minutemail.com',
    'guerrillamail.com',
    'mailinator.com',
    'tempmail.org',
    'temp-mail.org',
    'throwaway.email',
    'yopmail.com',
    'maildrop.cc',
    'sharklasers.com'
  ];
  
  const domain = email.split('@')[1]?.toLowerCase();
  return disposableDomains.includes(domain);
}

// Check for obviously invalid domains
export function hasInvalidDomain(email: string): boolean {
  const domain = email.split('@')[1]?.toLowerCase();
  if (!domain) return true;
  
  const invalidDomains = [
    'test.com',
    'example.com',
    'fake.com',
    'dummy.com',
    'invalid.com',
    'notfound.com',
    'nonexistent.com',
    'doesnotexist.com',
    'mailnotfound.com',
    'localhost',
    'local'
  ];
  
  return invalidDomains.includes(domain);
}

// Check for common test/fake email patterns
export function isTestEmail(email: string): boolean {
  const testPatterns = [
    /test@test\./i,
    /example@example\./i,
    /fake@fake\./i,
    /dummy@dummy\./i,
    /invalid@invalid\./i,
    /noreply@noreply\./i,
    /admin@admin\./i,
    /user@user\./i,
    /sample@sample\./i,
    /demo@demo\./i,
    /temp@temp\./i,
    /placeholder@placeholder\./i,
    // Common patterns that indicate non-existent emails
    /notfound@/i,
    /nonexistent@/i,
    /doesnotexist@/i,
    /mailnotfound@/i
  ];
  
  return testPatterns.some(pattern => pattern.test(email));
}

// Basic domain validation (checks if domain has MX record)
export async function validateEmailDomain(email: string): Promise<boolean> {
  try {
    const domain = email.split('@')[1];
    if (!domain) return false;
    
    // In a real implementation, you'd check MX records
    // For now, we'll do basic domain validation
    const response = await fetch(`https://api.example.com/resolve?name=${domain}&type=MX`);
    const data = await response.json();
    
    return data.Answer && data.Answer.length > 0;
  } catch (error) {
    console.error('Error validating email domain:', error);
    return true; // Default to true if we can't verify
  }
}

// Comprehensive email validation
export async function verifyEmail(email: string): Promise<EmailVerificationResult> {
  const result: EmailVerificationResult = {
    email,
    isValid: false,
    isDeliverable: false,
    confidence: 'low'
  };

  // Step 1: Format validation
  if (!validateEmailFormat(email)) {
    result.reason = 'Invalid email format';
    return result;
  }

  // Step 2: Check for test/fake emails
  if (isTestEmail(email)) {
    result.reason = 'Test or fake email detected';
    return result;
  }

  // Step 3: Check for invalid domains
  if (hasInvalidDomain(email)) {
    result.reason = 'Invalid or non-existent domain';
    return result;
  }

  // Step 4: Check for disposable emails
  if (isDisposableEmail(email)) {
    result.reason = 'Disposable email provider';
    result.isValid = true; // Format is valid, but not deliverable for business use
    return result;
  }

  // Step 5: Domain validation (optional, can be slow)
  const hasMXRecord = await validateEmailDomain(email);
  if (!hasMXRecord) {
    result.reason = 'Domain does not accept email';
    return result;
  }

  // If all checks pass
  result.isValid = true;
  result.isDeliverable = true;
  result.confidence = 'high';
  
  return result;
}

// Integration with external email verification service (example)
export async function verifyEmailWithService(email: string, apiKey?: string): Promise<EmailVerificationResult> {
  if (!apiKey) {
    // Fallback to basic verification
    return verifyEmail(email);
  }

  try {
    // Example integration with ZeroBounce or similar service
    // const response = await fetch(`https://api.example.com/v2/validate?api_key=${apiKey}&email=${email}`);
    // const data = await response.json();
    
    // For now, return basic verification
    return verifyEmail(email);
  } catch (error) {
    console.error('Error with email verification service:', error);
    return verifyEmail(email);
  }
}