// Simple test script to verify consultation flow
// Run with: node test-consultation-flow.js

async function testConsultationFlow() {
  console.log('🧪 Testing Consultation Flow\n');
  
  const testData = {
    lead_id: 'test-lead-123',
    email: 'user@example.com', // Use an invalid email to test failure handling
    phone: '1234567890',
    name: 'Test User'
  };
  
  try {
    // Step 1: Test consultation API
    console.log('📞 Testing consultation API...');
    const consultationResponse = await fetch('http://localhost:3000/api/consultation', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });
    
    const consultationResult = await consultationResponse.json();
    
    console.log(`   Status: ${consultationResponse.status}`);
    console.log(`   Success: ${consultationResult.success}`);
    console.log(`   Message: ${consultationResult.message}`);
    console.log(`   Consultation ID: ${consultationResult.consultation_id}`);
    console.log('');
    
    if (!consultationResponse.ok) {
      console.log('❌ Consultation API failed, stopping test');
      return;
    }
    
    // Step 2: Test consultation email
    console.log('📧 Testing consultation email...');
    const emailResponse = await fetch('http://localhost:3000/api/sendmail', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to: testData.email,
        name: testData.name,
        subject: 'Your Consultation with Acmewill.ai Legal Expert',
        attachPlaybook: false,
        leadId: testData.lead_id,
        submissionType: 'consultation',
        message: `
<div style="font-family: Arial, sans-serif;">
  <h2>Consultation Scheduled</h2>
  <p>Thanks, ${testData.name}. Our legal expert will contact you soon.</p>
  <p>We'll reach out to you at ${testData.phone} to schedule your consultation.</p>
</div>
        `
      })
    });
    
    const emailResult = await emailResponse.json();
    
    console.log(`   Status: ${emailResponse.status}`);
    console.log(`   Success: ${emailResult.success}`);
    console.log(`   Message: ${emailResult.message || emailResult.error}`);
    console.log('');
    
    if (emailResponse.ok) {
      console.log('✅ Consultation flow test completed successfully!');
    } else {
      console.log('❌ Email sending failed');
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Only run if this file is executed directly
if (require.main === module) {
  testConsultationFlow().catch(console.error);
}

module.exports = { testConsultationFlow };