# Testing Lead Tracking System in Bolt

## Manual Testing Steps

### 1. Test Anonymous Lead Creation

**Action:** Visit the homepage or early-access page

**Expected Result:**
- Open browser DevTools > Application > Local Storage
- You should see `willcraft_anonymous_id` with value like `anon_1234567890_abc123`
- Open browser Console and run:
  ```javascript
  localStorage.getItem('willcraft_anonymous_id')
  ```

### 2. Test UTM Parameter Tracking

**Action:** Visit with UTM parameters:
```
http://localhost:3000/?utm_source=google&utm_campaign=summer&utm_medium=cpc
```

**Expected Result:**
- Lead is created with UTM data captured
- Check database later to verify

### 3. Test Quiz Flow

**Actions:**
1. Scroll to "Are You Will-Ready?" quiz section
2. Answer the questions:
   - Q1: Select "Married / in a relationship"
   - Q2: Select "I invest in FDs, SIPs, insurance"
   - Q3: Select "Spouse / Partner" and "Children" (multi-select)
   - Q4: Select "Thought about it"
   - Q5: Select "Yes, send it to me"
3. Enter email: `test@example.com`
4. Click submit

**Expected Result:**
- Success message appears
- Check console for any errors

### 4. Test Early Access Signup

**Actions:**
1. Go to `/early-access` page
2. Fill in the form:
   - Name: "John Doe"
   - Email: "john@example.com"
   - Age Bracket: "31-45"
   - Check consent checkbox
3. Click "Request Early Access"

**Expected Result:**
- Success screen shows "Welcome to Acmewill.ai"
- No console errors

### 5. Verify Data in Supabase

After completing the above tests, check the database.

**Option A: Using the Test Query Page**
Visit: `http://localhost:3000/test-leads` (we'll create this)

**Option B: Using Supabase Directly**
Run these SQL queries in your Supabase SQL Editor or through the Bolt terminal.

## Database Verification Queries

Run these in order to see your test data:

### Query 1: View All Leads
```sql
SELECT
  id,
  anonymous_id,
  email,
  wants_playbook,
  utm_source,
  utm_campaign,
  first_seen_at,
  last_seen_at
FROM leads
ORDER BY first_seen_at DESC
LIMIT 10;
```

### Query 2: View Survey Submissions
```sql
SELECT
  s.id,
  s.life_stage,
  s.finance_stage,
  s.dependents,
  s.awareness,
  s.created_at,
  l.email as lead_email
FROM survey_submissions s
JOIN leads l ON l.id = s.lead_id
ORDER BY s.created_at DESC;
```

### Query 3: View Events
```sql
SELECT
  e.name,
  e.properties,
  e.occurred_at,
  l.email as lead_email,
  l.anonymous_id
FROM events e
JOIN leads l ON l.id = e.lead_id
ORDER BY e.occurred_at DESC
LIMIT 20;
```

### Query 4: View Email Queue
```sql
SELECT
  es.to_email,
  es.template,
  es.status,
  es.queued_at,
  l.anonymous_id
FROM email_sends es
JOIN leads l ON l.id = es.lead_id
ORDER BY es.queued_at DESC;
```

### Query 5: Complete Lead Journey
```sql
-- Get a specific lead's complete journey
-- Replace 'test@example.com' with your test email
WITH lead_info AS (
  SELECT id, anonymous_id, email, wants_playbook,
         utm_source, first_seen_at, last_seen_at
  FROM leads
  WHERE email = 'test@example.com'
)
SELECT
  'Lead Info' as type,
  json_build_object(
    'email', li.email,
    'anonymous_id', li.anonymous_id,
    'wants_playbook', li.wants_playbook,
    'utm_source', li.utm_source,
    'first_seen', li.first_seen_at,
    'last_seen', li.last_seen_at
  )::text as data
FROM lead_info li

UNION ALL

SELECT
  'Event' as type,
  json_build_object(
    'name', e.name,
    'properties', e.properties,
    'occurred_at', e.occurred_at
  )::text as data
FROM events e
JOIN lead_info li ON e.lead_id = li.id

UNION ALL

SELECT
  'Survey' as type,
  json_build_object(
    'life_stage', s.life_stage,
    'finance_stage', s.finance_stage,
    'dependents', s.dependents,
    'awareness', s.awareness
  )::text as data
FROM survey_submissions s
JOIN lead_info li ON s.lead_id = li.id

UNION ALL

SELECT
  'Email' as type,
  json_build_object(
    'template', es.template,
    'status', es.status,
    'queued_at', es.queued_at
  )::text as data
FROM email_sends es
JOIN lead_info li ON es.lead_id = li.id;
```

## Expected Test Results

After running all tests, you should see:

1. **In `leads` table:**
   - 1-2 lead records with your anonymous IDs
   - UTM parameters captured (if you used them)
   - Email addresses from quiz and early access form

2. **In `events` table:**
   - `page_view` events for each page visited
   - `quiz_started` event
   - `quiz_completed` event
   - `early_access_signup` event

3. **In `survey_submissions` table:**
   - 1 record with your quiz answers
   - Dependents as an array: `{spouse, children}`

4. **In `email_sends` table:**
   - 1-2 email records with status='queued'
   - Templates: `will_playbook` and/or `early_access_welcome`

## Troubleshooting

### Issue: No lead created
- Check browser console for errors
- Verify Supabase environment variables in `.env`
- Check RLS policies are enabled

### Issue: Can't see data in database
- Make sure you're using an authenticated user to query
- RLS policies block anonymous reads (by design)

### Issue: Events not appearing
- Check that lead_id is being passed correctly
- Verify the `trackEvent` function is being called

## Testing Return Visits

1. Complete the quiz with email
2. Clear your browser cache BUT keep localStorage
3. Revisit the homepage
4. Check that `last_seen_at` timestamp updates in the leads table
5. New events should link to the same lead_id
