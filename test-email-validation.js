// Simple test script to verify email validation
// Run with: node test-email-validation.js

const testEmails = [
  'user@example.com',           // Should pass (if it's a real email)
  'user@example.com',            // Should fail (invalid domain)
  'user@example.com',            // Should fail (invalid domain)
  'user@example.com',    // Should fail (disposable email)
  'invalid-email',            // Should fail (invalid format)
  'user@example.com', // Should fail (non-existent domain)
  'notfound@example.com',     // Should fail (test pattern)
  'user@example.com'     // Should pass (if it's a real email)
];

async function testEmailValidation() {
  console.log('🧪 Testing Email Validation\n');
  
  for (const email of testEmails) {
    try {
      const response = await fetch('http://localhost:3000/api/sendmail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: email,
          subject: 'Test Email Validation',
          message: '<p>This is a test email</p>',
          attachPlaybook: false,
          leadId: 'test-lead-123',
          name: 'Test User',
          submissionType: 'guide'
        })
      });
      
      const result = await response.json();
      
      console.log(`📧 ${email}:`);
      console.log(`   Status: ${response.status}`);
      console.log(`   Success: ${result.success}`);
      console.log(`   Message: ${result.message || result.error}`);
      console.log('');
      
    } catch (error) {
      console.log(`❌ ${email}: Error - ${error.message}\n`);
    }
  }
}

// Only run if this file is executed directly
if (require.main === module) {
  testEmailValidation().catch(console.error);
}

module.exports = { testEmailValidation };