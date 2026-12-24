# Consultation Setup Instructions

## Database Migration

To enable consultation tracking, you need to run the consultations table migration:

### Option 1: Using Supabase Dashboard
1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `supabase/migrations/add_consultations_table.sql`
4. Run the query

### Option 2: Using Supabase CLI
```bash
supabase db push
```

## Testing the Consultation Flow

### 1. Test the APIs directly:
```bash
# Test consultation API
node test-consultation-flow.js

# Test email validation
node test-email-validation.js
```

### 2. Test through the UI:
1. Go to your website
2. Complete the quiz
3. Choose "Book a consultation" 
4. Fill in your details
5. Check console logs for debugging info

## Troubleshooting

### Consultation emails not sending:
1. Check console logs in browser dev tools
2. Check server logs for email API calls
3. Verify email credentials in `.env` file
4. Temporarily disable email verification (already done for consultation emails)

### Database errors:
1. Ensure consultations table exists (run migration)
2. Check Supabase connection
3. Verify RLS policies allow inserts

### Common Issues:

**Issue**: "relation consultations does not exist"
**Solution**: Run the consultations table migration

**Issue**: Email verification blocking consultation emails
**Solution**: Already fixed - consultation emails skip verification

**Issue**: HTML validation warnings
**Solution**: Already fixed - replaced `<h2>` inside `<p>` with `<div>`

## Current Status

✅ HTML nesting issue fixed (div inside p tags replaced with proper structure)
✅ Consultation API handles missing table gracefully  
✅ Email verification re-enabled for ALL emails (including consultation)
✅ Enhanced email validation to catch more invalid patterns
✅ Consultation flow passes name parameter
✅ Enhanced error logging and debugging

## Email Validation Now Catches:

- Invalid email formats
- Test/fake email patterns (user@example.com, user@example.com, etc.)
- Invalid domains (test.com, example.com, nonexistent.com, etc.)
- Disposable email providers
- Non-existent domains

## Expected Behavior:

- ❌ `user@example.com` → Status: **failed** (invalid domain)
- ❌ `user@example.com` → Status: **failed** (invalid domain)  
- ❌ `user@example.com` → Status: **failed** (disposable email)
- ❌ `invalid-email` → Status: **failed** (invalid format)
- ✅ `user@example.com` → Status: **sent** (valid email)

The consultation flow should now work properly and invalid emails will be properly marked as "failed" in the email_sends table.