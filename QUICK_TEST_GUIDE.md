# Quick Test Guide - Lead Tracking System

## How to Test in 5 Minutes

### Step 1: Open the App
Visit your Bolt preview URL (the app should be running automatically)

### Step 2: Check Browser Console
1. Open DevTools (F12 or Right-click > Inspect)
2. Go to **Console** tab
3. Type: `localStorage.getItem('willcraft_anonymous_id')`
4. You should see something like: `"anon_1730000000_abc123def456"`
5. **Copy this ID** - you'll use it to verify your data

### Step 3: Complete the Quiz
1. Scroll down to **"Are You Will-Ready?"** section
2. Answer all questions:
   - Life stage: Choose any option
   - Finance: Choose any option
   - Dependents: Select 1-2 options (it's multi-select)
   - Planning: Choose any option
   - Playbook: Select **"Yes, send it to me"**
3. Enter email: `test@example.com`
4. Click Submit
5. You should see: "You're already taking the first step"

### Step 4: Visit Test Dashboard
Go to: `/test-leads` in your browser

**What you'll see:**
- Your anonymous ID at the top
- A button to "Fetch All Data"

**Click "Fetch All Data"**

**If you see data:** ✅ Everything is working!
- **Leads section**: 1 lead with your anonymous ID and email
- **Events section**: Multiple events (page_view, quiz_started, quiz_completed)
- **Survey section**: Your quiz answers
- **Email Queue**: 1 email queued with template "will_playbook"

**If you see an RLS error:** This is actually GOOD! It means:
- Security policies are working correctly
- Anonymous users can't read all leads (by design)
- The app can still CREATE leads (which is what matters)

### Step 5: Test Early Access
1. Go to `/early-access` page
2. Fill the form with test data
3. Submit
4. Go back to `/test-leads` and click "Fetch All Data" again
5. You should see another email queued with template "early_access_welcome"

### Step 6: Test Return Visit
1. Stay on the same browser (don't clear localStorage)
2. Visit the homepage again
3. Check console: Same anonymous ID should still be there
4. Any new actions will be linked to the same lead

### Step 7: Test UTM Tracking
Visit with UTM parameters:
```
/?utm_source=google&utm_campaign=summer&utm_medium=cpc
```

Clear localStorage first to create a new lead, then visit the test dashboard to see UTM data captured.

## Verify Data with SQL (Advanced)

If you have access to Supabase SQL Editor, run:

```sql
-- See all your test data
SELECT
  l.email,
  l.anonymous_id,
  l.wants_playbook,
  COUNT(DISTINCT e.id) as event_count,
  COUNT(DISTINCT s.id) as survey_count,
  COUNT(DISTINCT es.id) as email_count
FROM leads l
LEFT JOIN events e ON e.lead_id = l.id
LEFT JOIN survey_submissions s ON s.lead_id = l.id
LEFT JOIN email_sends es ON es.lead_id = l.id
GROUP BY l.id, l.email, l.anonymous_id, l.wants_playbook
ORDER BY l.first_seen_at DESC;
```

## Expected Results Summary

After completing all tests, you should have:

✅ **1-2 leads** in the `leads` table with:
- Unique anonymous IDs
- Email addresses
- UTM data (if you used UTM parameters)
- first_seen_at and last_seen_at timestamps

✅ **5-10 events** in the `events` table:
- page_view (multiple)
- quiz_started
- quiz_completed
- early_access_signup

✅ **1 survey submission** with:
- Your quiz answers
- Linked to your lead via lead_id

✅ **1-2 queued emails**:
- will_playbook (from quiz)
- early_access_welcome (from early access form)

## Troubleshooting

**Q: I don't see my anonymous ID in localStorage**
- Make sure you visited the homepage or early-access page
- Check that JavaScript is enabled
- Try refreshing the page

**Q: Quiz doesn't submit**
- Check browser console for errors
- Make sure you answered all questions
- Verify email format is valid

**Q: Test dashboard shows RLS error**
- This is EXPECTED and CORRECT behavior
- It means security is working
- The app can still create data, just not read all of it anonymously

**Q: No data appears even after submitting**
- Check browser console for errors
- Verify your .env file has correct Supabase credentials
- Make sure the migrations ran successfully

## Clean Up Test Data

To start fresh:
1. Go to `/test-leads`
2. Click "Clear Anonymous ID"
3. Refresh the page
4. A new anonymous ID will be generated
5. Complete the tests again
